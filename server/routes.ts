import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  app.get(api.kpis.list.path, async (req, res) => {
    const kpis = await storage.getKpis();
    res.json(kpis);
  });

  app.get(api.kpis.getAnalytics.path, async (req, res) => {
    const kpiId = Number(req.params.id);
    const data = await storage.getAnalytics(kpiId);
    res.json(data);
  });

  // Seed database if empty
  await storage.seedKpis();

  return httpServer;
}
