"use client";
import { useDroppable } from "@dnd-kit/core";
import { motion, AnimatePresence } from "framer-motion";
import QueueCard from "@/components/queue/QueueCard";

const STAFF_STATUS = {
  AVAILABLE: { label: "Available",        color: "#10B981", dot: "#10B981" },
  SERVING:   { label: "Serving customer", color: "#F59E0B", dot: "#F59E0B" },
  BREAK:     { label: "On break",         color: "#64748B", dot: "#64748B" },
};

export default function StaffCard({ staff, servedCustomer, onComplete }) {
  const { setNodeRef, isOver, active } = useDroppable({ id: staff.id });
  const status  = STAFF_STATUS[staff.status] || STAFF_STATUS.AVAILABLE;
  const canDrop = staff.status === "AVAILABLE" && !!active;
  const blocked = staff.status === "SERVING"   && !!active;

  return (
    <motion.div layout
      style={{
        backgroundColor: "#1A1D2E",
        border: `1px solid ${isOver && canDrop ? "#06B6D4" : "#2A2D3E"}`,
        borderRadius: "12px",
        boxShadow: isOver && canDrop ? "0 0 0 1px #06B6D4, 0 0 20px rgba(6,182,212,0.15)" : "none",
      }}
      className={`flex flex-col overflow-hidden transition-all duration-200 ${isOver && blocked ? "animate-shake" : ""}`}
    >
      {/* Staff header */}
      <div style={{ borderBottom: "1px solid #2A2D3E" }} className="flex items-center gap-3 p-4">
        <div style={{ backgroundColor: staff.avatarColor || "#06B6D4" }}
          className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold">
          {staff.avatar}
        </div>
        <div>
          <p style={{ color: "#F1F5F9" }} className="text-sm font-semibold">{staff.name}</p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: status.dot }} />
            <span className="text-xs font-medium" style={{ color: status.color }}>{status.label}</span>
          </div>
        </div>
      </div>

      {/* Drop zone */}
      <div ref={setNodeRef}
        style={{ backgroundColor: isOver && canDrop ? "rgba(6,182,212,0.05)" : isOver && blocked ? "rgba(239,68,68,0.05)" : "transparent" }}
        className="flex-1 p-3 min-h-[120px] transition-colors duration-200"
      >
        <AnimatePresence mode="wait">
          {servedCustomer ? (
            <motion.div key={servedCustomer.id}
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              <div className="mb-1.5">
                <span style={{ backgroundColor: "rgba(245,158,11,0.15)", color: "#F59E0B", border: "1px solid rgba(245,158,11,0.3)" }}
                  className="text-[10px] font-bold px-2 py-0.5 rounded-full">IN SERVICE</span>
              </div>
              <QueueCard customer={servedCustomer} onComplete={onComplete} />
            </motion.div>
          ) : (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{
                border: `2px dashed ${isOver && canDrop ? "#06B6D4" : "#2A2D3E"}`,
                backgroundColor: isOver && canDrop ? "rgba(6,182,212,0.05)" : "transparent",
                borderRadius: "10px",
                color: isOver && canDrop ? "#06B6D4" : "#475569",
              }}
              className="h-full min-h-[88px] flex flex-col items-center justify-center text-sm font-medium gap-1 transition-all duration-200"
            >
              <span className="text-xl">{isOver && canDrop ? "✨" : "+"}</span>
              <span className="text-xs">{isOver && canDrop ? "Release to assign" : "Drop customer here"}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
