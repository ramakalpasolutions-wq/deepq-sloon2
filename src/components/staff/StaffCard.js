"use client";
import { useDroppable } from "@dnd-kit/core";
import { motion, AnimatePresence } from "framer-motion";
import QueueCard from "@/components/queue/QueueCard";

const STAFF_STATUS = {
  AVAILABLE: { label: "Available",        color: "#10B981", dot: "bg-emerald-400" },
  SERVING:   { label: "Serving customer", color: "#F59E0B", dot: "bg-amber-400"   },
  BREAK:     { label: "On break",         color: "#6B7280", dot: "bg-gray-400"    },
};

export default function StaffCard({ staff, servedCustomer, onComplete }) {
  const { setNodeRef, isOver, active } = useDroppable({ id: staff.id });
  const status  = STAFF_STATUS[staff.status] || STAFF_STATUS.AVAILABLE;
  const canDrop = staff.status === "AVAILABLE" && !!active;
  const blocked = staff.status === "SERVING"   && !!active;

  return (
    <motion.div
      layout
      className={`bg-white flex flex-col overflow-hidden transition-all duration-200 ${isOver && blocked ? "animate-shake" : ""}`}
      style={{
        borderRadius: "12px",
        border: `1px solid ${isOver && canDrop ? "#06B6D4" : "#E5E7EB"}`,
        boxShadow: isOver && canDrop
          ? "0 0 0 1px #06B6D4, 0 0 16px rgba(6,182,212,0.15)"
          : "0 2px 8px rgba(0,0,0,0.06)",
      }}
    >
      {/* Staff header */}
      <div className="flex items-center gap-3 p-4 border-b border-neutral-100">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shadow"
          style={{ backgroundColor: staff.avatarColor || "#06B6D4" }}
        >
          {staff.avatar}
        </div>
        <div>
          <p className="text-sm font-semibold text-neutral-800">{staff.name}</p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className={`inline-block w-2 h-2 rounded-full ${status.dot}`} />
            <span className="text-xs font-medium" style={{ color: status.color }}>
              {status.label}
            </span>
          </div>
        </div>
      </div>

      {/* Drop zone */}
      <div
        ref={setNodeRef}
        className={`flex-1 p-3 min-h-[120px] transition-colors duration-200 ${isOver && canDrop ? "bg-cyan-50/60" : ""} ${isOver && blocked ? "bg-red-50/60" : ""}`}
      >
        <AnimatePresence mode="wait">
          {servedCustomer ? (
            <motion.div
              key={servedCustomer.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              <div className="mb-1.5">
                <span className="text-[10px] font-bold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full border border-amber-200">
                  IN SERVICE
                </span>
              </div>
              <QueueCard customer={servedCustomer} onComplete={onComplete} />
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={`h-full min-h-[88px] flex flex-col items-center justify-center rounded-xl border-2 border-dashed text-sm font-medium transition-all duration-200 gap-1 ${isOver && canDrop ? "border-[#06B6D4] text-[#06B6D4] bg-cyan-50" : "border-neutral-200 text-neutral-400"}`}
            >
              <span className="text-xl">{isOver && canDrop ? "✨" : "+"}</span>
              <span className="text-xs">
                {isOver && canDrop ? "Release to assign" : "Drop customer here to assign"}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
