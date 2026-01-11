import { pgTable, text, serial, numeric, timestamp, integer, varchar, index, jsonb } from "drizzle-orm/pg-core";
import { relations, sql } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)]
);

// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const kpis = pgTable("kpis", {
  id: serial("id").primaryKey(),
  label: text("label").notNull(),
  value: numeric("value").notNull(),
  unit: text("unit").notNull(),
  change: numeric("change").notNull(),
  trend: text("trend").notNull(),
  category: text("category").notNull(),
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
export type User = typeof users.$inferSelect;
export type UpsertUser = typeof users.$inferInsert;
