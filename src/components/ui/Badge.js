import { QUEUE_TYPES } from "@/lib/constants";

export default function Badge({ type }) {
  const t = QUEUE_TYPES[type] || QUEUE_TYPES.VIRTUAL;
  return (
    <span
      className={`text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full border ${t.bg} ${t.text}`}
      style={{ borderColor: t.color + "40" }}
    >
      {t.label}
    </span>
  );
}
