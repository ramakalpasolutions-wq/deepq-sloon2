"use client";
import { motion } from "framer-motion";

export default function StatCard({ label, value, sub, subColor, live, accentColor }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
      style={{
        backgroundColor: "#1A1D2E",
        border: "1px solid #2A2D3E",
        borderTop: `2px solid ${accentColor || "#06B6D4"}`,
        borderRadius: "12px",
      }}
      className="p-5 flex flex-col gap-1"
    >
      <span style={{ color: "#64748B" }} className="text-xs font-semibold tracking-widest uppercase">{label}</span>
      <span style={{ color: "#F1F5F9" }} className="text-3xl font-bold">{value}</span>
      <div className="flex items-center gap-1.5">
        {live && <span className="live-dot inline-block w-2 h-2 rounded-full" style={{ backgroundColor: "#10B981" }} />}
        <span className={`text-xs font-medium ${subColor}`}>{live ? "Live Updates" : sub}</span>
      </div>
    </motion.div>
  );
}
