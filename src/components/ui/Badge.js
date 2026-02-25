import { QUEUE_TYPES } from "@/lib/constants";

const BADGE_STYLES = {
  VIRTUAL:     { color: "#3B82F6", bg: "rgba(59,130,246,0.15)",   label: "VIRTUAL"     },
  WALKIN:      { color: "#F59E0B", bg: "rgba(245,158,11,0.15)",   label: "WALK-IN"     },
  APPOINTMENT: { color: "#8B5CF6", bg: "rgba(139,92,246,0.15)",   label: "APPOINTMENT" },
};

export default function Badge({ type }) {
  const s = BADGE_STYLES[type] || BADGE_STYLES.VIRTUAL;
  return (
    <span
      style={{ color: s.color, backgroundColor: s.bg, border: `1px solid ${s.color}40` }}
      className="text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full"
    >
      {s.label}
    </span>
  );
}
