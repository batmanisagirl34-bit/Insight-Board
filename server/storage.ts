import { kpis, analytics, type Kpi, type Analytics, type InsertKpi, type InsertAnalytics } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getKpis(): Promise<Kpi[]>;
  getAnalytics(kpiId: number): Promise<Analytics[]>;
  createKpi(kpi: InsertKpi): Promise<Kpi>;
  createAnalytics(data: InsertAnalytics): Promise<Analytics>;
  seedKpis(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getKpis(): Promise<Kpi[]> {
    return await db.select().from(kpis);
  }

  async getAnalytics(kpiId: number): Promise<Analytics[]> {
    return await db.select()
      .from(analytics)
      .where(eq(analytics.kpiId, kpiId))
      .orderBy(analytics.date);
  }

  async createKpi(insertKpi: InsertKpi): Promise<Kpi> {
    const [kpi] = await db.insert(kpis).values(insertKpi).returning();
    return kpi;
  }

  async createAnalytics(insertAnalytics: InsertAnalytics): Promise<Analytics> {
    const [entry] = await db.insert(analytics).values(insertAnalytics).returning();
    return entry;
  }

  async seedKpis(): Promise<void> {
    const existing = await this.getKpis();
    if (existing.length > 0) return;

    const kpiData = [
      {
        label: "Total Revenue",
        value: "125430",
        unit: "$",
        change: "12.5",
        trend: "up",
        category: "Finance"
      },
      {
        label: "Active Users",
        value: "10293",
        unit: "",
        change: "5.2",
        trend: "up",
        category: "Growth"
      },
      {
        label: "Bounce Rate",
        value: "42.3",
        unit: "%",
        change: "-2.1",
        trend: "down", // Good contextually, but physically down
        category: "Product"
      },
      {
        label: "Avg. Session Duration",
        value: "272", // seconds
        unit: "s",
        change: "0.5",
        trend: "neutral",
        category: "Product"
      }
    ];

    for (const k of kpiData) {
      const kpi = await this.createKpi(k);
      
      // Generate 30 days of analytics
      const today = new Date();
      let currentValue = parseFloat(k.value);
      
      for (let i = 30; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        
        // Add some random variance
        const variance = (Math.random() - 0.5) * (currentValue * 0.1); 
        const dailyValue = currentValue - variance * (i / 10); // Simple trend simulation

        await this.createAnalytics({
          kpiId: kpi.id,
          date: date,
          value: dailyValue.toFixed(2)
        });
      }
    }
  }
}

export const storage = new DatabaseStorage();
