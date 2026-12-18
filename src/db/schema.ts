import { boolean, jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const assessments = pgTable("assessments", {
  id: uuid("id").defaultRandom().primaryKey(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  name: text("name").notNull(),
  clientCode: text("client_code"),
  birthDate: text("birth_date").notNull(),
  ageGroup: text("age_group").notNull(),
  mode: text("mode").notNull().default("self"),
  nonVerbal: boolean("non_verbal").notNull().default(false),
  signals: jsonb("signals").notNull(),
  results: jsonb("results").notNull(),
  observations: jsonb("observations").notNull(),
  sessionNote: text("session_note"),
  aiText: text("ai_text"),
  aiSource: text("ai_source"),
});

export type AssessmentRow = typeof assessments.$inferSelect;
