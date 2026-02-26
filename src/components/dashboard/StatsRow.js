"use client";
import StatCard from "@/components/ui/StatCard";

export default function StatsRow({ stats }) {
  const cards = [
    { label: "CUSTOMERS TODAY", value: String(stats.customers),  sub: "↑ 15% vs yesterday",  subColor: "text-emerald-500" },
    { label: "AVG WAIT TIME",   value: `${stats.avgWait}min`,    sub: "↓ 3 min improvement", subColor: "text-emerald-500" },
    { label: "IN QUEUE NOW",    value: String(stats.inQueue),    live: true,                  subColor: "text-emerald-500" },
    { label: "STAFF ACTIVE",    value: `${stats.staffActive}/4`, sub: "75% utilization",      subColor: "text-neutral-400" },
  ];
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((c) => <StatCard key={c.label} {...c} />)}
    </div>
  );
}
