"use client";
import StatCard from "@/components/ui/StatCard";

export default function StatsRow({ stats }) {
  const cards = [
    { label: "CUSTOMERS TODAY", value: String(stats.customers),  sub: "↑ 15% vs yesterday",  subColor: "text-emerald-400", accentColor: "#3B82F6" },
    { label: "AVG WAIT TIME",   value: `${stats.avgWait}min`,    sub: "↓ 3 min improvement", subColor: "text-emerald-400", accentColor: "#F59E0B" },
    { label: "IN QUEUE NOW",    value: String(stats.inQueue),    live: true,                  subColor: "text-emerald-400", accentColor: "#06B6D4" },
    { label: "STAFF ACTIVE",    value: `${stats.staffActive}/4`, sub: "75% utilization",      subColor: "text-slate-400",  accentColor: "#8B5CF6" },
  ];
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((c) => <StatCard key={c.label} {...c} />)}
    </div>
  );
}
