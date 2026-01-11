import { pgTable, text, serial, numeric, timestamp, integer } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const kpis = pgTable("kpis", {
  id: serial("id").primaryKey(),
  label: text("label").notNull(),
  value: numeric("value").notNull(),
  unit: text("unit").notNull(), // e.g., "$", "%", ""
  change: numeric("change").notNull(), // percentage change vs last period
  trend: text("trend").notNull(), // 'up', 'down', 'neutral'
  category: text("category").notNull(), // e.g., 'Finance', 'Operations', 'Growth'
});

export const analytics = pgTable("analytics", {
  id: serial("id").primaryKey(),
  kpiId: integer("kpi_id").notNull(),
  date: timestamp("date").notNull(),
  value: numeric("value").notNull(),
});

export const kpisRelations = relations(kpis, ({ many }) => ({
  analytics: many(analytics),
}));

export const analyticsRelations = relations(analytics, ({ one }) => ({
  kpi: one(kpis, {
    fields: [analytics.kpiId],
    references: [kpis.id],
  }),
}));

export const insertKpiSchema = createInsertSchema(kpis).omit({ id: true });
export const insertAnalyticsSchema = createInsertSchema(analytics).omit({ id: true });

export type Kpi = typeof kpis.$inferSelect;
export type Analytics = typeof analytics.$inferSelect;
