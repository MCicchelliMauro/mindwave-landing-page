import { db } from '../src/db/index';
import { leads, conversations } from '../src/db/schema';

export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });

  const { name, email, message } = req.body as {
    name: string;
    email: string;
    message: string;
  };

  if (!name || !email) {
    return res.status(400).json({ error: 'Nombre y email son requeridos' });
  }

  try {
    const [lead] = await db.insert(leads).values({ name, email, message }).returning();
    const [conversation] = await db.insert(conversations).values({ leadId: lead.id }).returning();

    // Notificar a n8n en background (fire & forget)
    const n8nUrl = process.env.VITE_N8N_CONTACTO_URL;
    if (n8nUrl) {
      fetch(n8nUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message, leadId: lead.id }),
      }).catch((err) => console.error('n8n notify error:', err));
    }

    return res.status(201).json({ leadId: lead.id, conversationId: conversation.id });
  } catch (error) {
    console.error('Error creating lead:', error);
    return res.status(500).json({ error: 'Error al guardar el contacto' });
  }
}
