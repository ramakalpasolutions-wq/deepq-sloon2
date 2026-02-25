"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LiveBanner() {
  const [syncing, setSyncing] = useState(false);
  useEffect(() => {
    const id = setInterval(() => {
      setSyncing(true);
      setTimeout(() => setSyncing(false), 1500);
    }, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <AnimatePresence>
      {syncing && (
        <motion.div
          initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
          className="mx-6 mt-2 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-medium px-4 py-2 rounded-card flex items-center gap-2"
        >
          <span className="live-dot inline-block w-2 h-2 rounded-full bg-amber-400" />
          Syncing… Updated 3 seconds ago
        </motion.div>
      )}
    </AnimatePresence>
  );
}
