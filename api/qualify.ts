import { generateText } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { db } from '../src/db/index';
import { leadScores } from '../src/db/schema';

const QUALIFIER_PROMPT = `Sos un analista especializado en calificación de leads para Mindwave, una agencia de desarrollo web con IA y automatizaciones.

Analizá la conversación y devolvé SOLO un JSON válido con esta estructura (sin markdown, sin texto extra):
{
  "score": <número del 1 al 10>,
  "projectType": "<tipo detectado: landing|ecommerce|saas|chatbot|automatizacion|portfolio|otro>",
  "budgetSignal": "<alto|medio|bajo|desconocido>",
  "urgency": "<alta|media|baja|desconocida>",
  "complexity": "<alta|media|baja>",
  "reasoning": "<1-2 oraciones explicando el score>"
}

Criterios de score:
- 8-10: Budget claro y razonable, proyecto bien definido, urgencia alta o media
- 5-7: Budget estimado o vago, proyecto parcialmente definido, urgencia media o baja
- 1-4: Sin mención de budget, proyecto muy vago, sin urgencia clara`;

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return res.status(405).end();

  const { messages, leadId, conversationId } = req.body as {
    messages: { role: string; content: string }[];
    leadId: string;
    conversationId: string;
  };

  if (!messages || !leadId || !conversationId) {
    return res.status(400).json({ error: 'Faltan parámetros requeridos' });
  }

  const google = createGoogleGenerativeAI({ apiKey: process.env.GEMINI_API_KEY! });

  try {
    const conversationText = messages
      .map((m) => `${m.role === 'user' ? 'Cliente' : 'Consultor'}: ${m.content}`)
      .join('\n');

    const { text } = await generateText({
      model: google('gemini-2.5-flash'),
      system: QUALIFIER_PROMPT,
      messages: [{ role: 'user', content: `Conversación a analizar:\n${conversationText}` }],
      maxTokens: 512,
      temperature: 0.2,
    });

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('Respuesta sin JSON válido');

    const q = JSON.parse(jsonMatch[0]);

    await db.insert(leadScores).values({
      leadId,
      conversationId,
      score: q.score,
      projectType: q.projectType,
      budgetSignal: q.budgetSignal,
      urgency: q.urgency,
      complexity: q.complexity,
      reasoning: q.reasoning,
    });

    return res.status(200).json(q);
  } catch (error) {
    console.error('Qualify error:', error);
    return res.status(500).json({ error: 'Error en calificación' });
  }
}
