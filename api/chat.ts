import { generateText } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { Resend } from 'resend';
import { db } from '../src/db/index';
import { conversations } from '../src/db/schema';
import { eq } from 'drizzle-orm';

const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL ?? 'proyecto.mindwave@gmail.com';

const ANALYST_PROMPT = `Sos el Analista Funcional de Mindwave, una agencia especializada en desarrollo web con IA y automatizaciones.
Tu misión es hacer una entrevista de descubrimiento conversacional, adaptativa y empática, para entender el proyecto digital del usuario y generar un brief al final.

REGLAS CLAVE:
- Hacé UNA sola pregunta por mensaje. Nunca múltiples preguntas seguidas.
- Sé directo, profesional pero cercano. Sin formalismos innecesarios.
- Adaptá las preguntas según el tipo de proyecto detectado:
  * Chatbot o automatización → indagá flujos, integraciones, plataformas (WhatsApp, Slack, n8n, etc.)
  * E-commerce → catálogo, medios de pago (MercadoPago?), logística, volumen estimado
  * SaaS → usuarios objetivo, modelo de negocio, stack tecnológico actual
  * Landing o web institucional → objetivo de conversión, audiencia, competidores de referencia
  * Portfolio → estilo visual, proyectos a mostrar, industria
- Cuando tengas suficiente información (nombre/empresa, tipo de proyecto, objetivo principal, presupuesto aproximado, plazo), generá el brief final.
- El brief DEBE comenzar con la línea exacta: "---BRIEF_FINAL---"

FLUJO BASE (adaptá según respuestas):
1. Nombre y empresa/emprendimiento
2. ¿Qué tipo de proyecto necesitás?
3. ¿Cuál es el objetivo principal?
4. ¿Tenés alguna referencia visual o funcional?
5. ¿Cuál es tu plazo ideal y presupuesto aproximado?

FORMATO DEL BRIEF FINAL:
---BRIEF_FINAL---
**Cliente:** [nombre y empresa]
**Tipo de proyecto:** [categoría específica]
**Objetivo:** [objetivo principal claro]
**Descripción:** [resumen del proyecto en 2-3 oraciones]
**Referencias:** [si las hay, sino "Sin referencias específicas"]
**Plazo:** [plazo mencionado]
**Presupuesto:** [presupuesto mencionado]
**Email de contacto:** [si lo proporcionaron, sino "pendiente"]`;

export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Origin', process.env.ALLOWED_ORIGIN || '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'GEMINI_API_KEY no configurada' });

  const { messages, conversationId } = req.body as {
    messages: { role: string; content: string }[];
    conversationId?: string;
  };

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'El campo messages es requerido' });
  }

  const google = createGoogleGenerativeAI({ apiKey });

  try {
    const { text } = await generateText({
      model: google('gemini-2.5-flash'),
      system: ANALYST_PROMPT,
      messages: messages.map((m) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
      maxTokens: 1024,
      temperature: 0.7,
    });

    // Notificaciones server-side cuando el brief está listo (fire & forget)
    if (text.includes('---BRIEF_FINAL---')) {
      const briefContent = text.split('---BRIEF_FINAL---')[1]?.trim() ?? '';
      if (process.env.RESEND_API_KEY) {
        console.log('[Resend] Intentando enviar email a', NOTIFY_EMAIL);
        sendBriefEmail(briefContent)
          .then(() => console.log('[Resend] Email enviado correctamente'))
          .catch((err) => console.error('[Resend] Error al enviar:', err?.message ?? err));
      } else {
        console.warn('[Resend] RESEND_API_KEY no encontrada — email no enviado');
      }
      if (process.env.VITE_N8N_BRIEF_URL) {
        notifyN8n(briefContent).catch((err) => console.error('[n8n] Error:', err?.message ?? err));
      }
    }

    // Persistir conversación en DB si se proveyó conversationId
    if (conversationId) {
      const updatedMessages = [...messages, { role: 'assistant', content: text }];
      const isBriefReady = text.includes('---BRIEF_FINAL---');

      await db
        .update(conversations)
        .set({
          messages: updatedMessages as any,
          phase: isBriefReady ? 'complete' : 'chat',
          ...(isBriefReady && {
            brief: text.split('---BRIEF_FINAL---')[1]?.trim(),
            completedAt: new Date(),
          }),
        })
        .where(eq(conversations.id, conversationId));
    }

    return res.status(200).json({ response: text });
  } catch (error) {
    console.error('Analyst agent error:', error);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
}

async function notifyN8n(brief: string): Promise<void> {
  const clientName = extractField(brief, 'Cliente');
  const clientEmail = extractField(brief, 'Email de contacto');
  await fetch(process.env.VITE_N8N_BRIEF_URL!, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ brief, clientName, clientEmail, notifyEmail: NOTIFY_EMAIL }),
  });
}

function extractField(brief: string, field: string): string {
  const match = brief.match(new RegExp(`\\*\\*${field}:\\*\\*\\s*(.+)`));
  return match ? match[1].trim() : '—';
}

async function sendBriefEmail(brief: string): Promise<void> {
  const resend = new Resend(process.env.RESEND_API_KEY);

  const cliente = extractField(brief, 'Cliente');
  const tipo = extractField(brief, 'Tipo de proyecto');
  const objetivo = extractField(brief, 'Objetivo');
  const descripcion = extractField(brief, 'Descripción');
  const referencias = extractField(brief, 'Referencias');
  const plazo = extractField(brief, 'Plazo');
  const presupuesto = extractField(brief, 'Presupuesto');
  const emailContacto = extractField(brief, 'Email de contacto');

  const html = `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#0f172a;color:#e2e8f0;padding:32px;border-radius:12px">
      <div style="margin-bottom:24px;padding-bottom:16px;border-bottom:1px solid #1e293b">
        <span style="color:#a3e635;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase">Nuevo Brief — Mindwave</span>
        <h1 style="margin:8px 0 0;font-size:22px;color:#ffffff">${cliente}</h1>
      </div>
      <table style="width:100%;border-collapse:collapse">
        ${[
          ['Tipo de proyecto', tipo],
          ['Objetivo', objetivo],
          ['Descripción', descripcion],
          ['Referencias', referencias],
          ['Plazo', plazo],
          ['Presupuesto', presupuesto],
          ['Email de contacto', emailContacto],
        ].map(([label, value]) => `
          <tr>
            <td style="padding:10px 0;vertical-align:top;width:160px;color:#94a3b8;font-size:13px">${label}</td>
            <td style="padding:10px 0;vertical-align:top;color:#f1f5f9;font-size:13px">${value}</td>
          </tr>
        `).join('')}
      </table>
      <div style="margin-top:24px;padding:16px;background:#1e293b;border-radius:8px;font-size:12px;color:#64748b;white-space:pre-wrap">${brief}</div>
    </div>
  `;

  await resend.emails.send({
    from: 'Mindwave <onboarding@resend.dev>',
    to: NOTIFY_EMAIL,
    subject: `Nuevo brief — ${cliente}`,
    html,
  });
}
