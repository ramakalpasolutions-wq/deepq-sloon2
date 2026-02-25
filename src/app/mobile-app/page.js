"use client";
import { motion } from "framer-motion";
export default function MobileAppPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-neutral-400"
    >
      <span className="text-6xl">📱</span>
      <h2 className="text-2xl font-bold text-neutral-700 font-display">Mobile App</h2>
      <p className="text-sm">Coming soon — build it next!</p>
    </motion.div>
  );
}
