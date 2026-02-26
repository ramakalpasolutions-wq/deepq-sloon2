"use client";
import { motion } from "framer-motion";

export default function StatCard({ label, value, sub, subColor, live }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
      className="bg-white rounded-xl border border-neutral-200 p-5 flex flex-col gap-1 shadow-sm hover:shadow-md transition-shadow duration-200"
    >
      <span className="text-xs font-semibold tracking-widest text-neutral-400 uppercase">{label}</span>
      <span className="text-3xl font-bold text-neutral-900">{value}</span>
      <div className="flex items-center gap-1.5">
        {live && <span className="live-dot inline-block w-2 h-2 rounded-full bg-emerald-400" />}
        <span className={`text-xs font-medium ${subColor}`}>{live ? "Live Updates" : sub}</span>
      </div>
    </motion.div>
  );
}
