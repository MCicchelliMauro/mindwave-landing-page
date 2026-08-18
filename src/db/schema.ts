import { pgTable, uuid, text, integer, jsonb, timestamp } from 'drizzle-orm/pg-core';

export const leads = pgTable('leads', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  message: text('message'),
  source: text('source').default('contact_modal'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const conversations = pgTable('conversations', {
  id: uuid('id').defaultRandom().primaryKey(),
  leadId: uuid('lead_id').references(() => leads.id),
  messages: jsonb('messages')
    .$type<Array<{ role: string; content: string }>>()
    .default([]),
  brief: text('brief'),
  phase: text('phase').default('chat'),
  createdAt: timestamp('created_at').defaultNow(),
  completedAt: timestamp('completed_at'),
});

export const leadScores = pgTable('lead_scores', {
  id: uuid('id').defaultRandom().primaryKey(),
  leadId: uuid('lead_id').references(() => leads.id),
  conversationId: uuid('conversation_id').references(() => conversations.id),
  score: integer('score'),
  projectType: text('project_type'),
  budgetSignal: text('budget_signal'),
  urgency: text('urgency'),
  complexity: text('complexity'),
  reasoning: text('reasoning'),
  createdAt: timestamp('created_at').defaultNow(),
});
