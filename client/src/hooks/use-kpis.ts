import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

// GET /api/kpis
export function useKpis() {
  return useQuery({
    queryKey: [api.kpis.list.path],
    queryFn: async () => {
      const res = await fetch(api.kpis.list.path, { credentials: "include" });
      if (!res.ok) throw new Error('Failed to fetch KPIs');
      return api.kpis.list.responses[200].parse(await res.json());
    },
  });
}

// GET /api/kpis/:id/analytics
export function useKpiAnalytics(kpiId: number | undefined) {
  return useQuery({
    queryKey: [api.kpis.getAnalytics.path, kpiId],
    enabled: !!kpiId,
    queryFn: async () => {
      if (!kpiId) throw new Error("KPI ID required");
      const url = buildUrl(api.kpis.getAnalytics.path, { id: kpiId });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return []; // Handle 404 gracefully for charts
      if (!res.ok) throw new Error('Failed to fetch KPI analytics');
      return api.kpis.getAnalytics.responses[200].parse(await res.json());
    },
  });
}
