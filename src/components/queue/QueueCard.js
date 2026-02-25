"use client";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { motion } from "framer-motion";
import { useState } from "react";
import Badge from "@/components/ui/Badge";
import { Scissors, Clock, Calendar, Droplets, Sparkles } from "lucide-react";

const SERVICE_ICONS = {
  "Haircut":    <Scissors size={13} />,
  "Hair Color": <Droplets size={13} />,
  "Facial":     <Sparkles size={13} />,
  "Manicure":   <Sparkles size={13} />,
  "Spa":        <Sparkles size={13} />,
  "Shave":      <Scissors size={13} />,
};

const TYPE_COLORS = {
  VIRTUAL:     "#3B82F6",
  WALKIN:      "#F59E0B",
  APPOINTMENT: "#8B5CF6",
};

export default function QueueCard({ customer, onComplete, shake }) {
  const [expanded, setExpanded] = useState(false);
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: customer.id,
    data: { customer },
  });

  const borderColor = TYPE_COLORS[customer.type] || "#3B82F6";

  return (
    <motion.div
      ref={setNodeRef}
      style={{
        transform: CSS.Translate.toString(transform),
        zIndex: isDragging ? 999 : 1,
        backgroundColor: isDragging ? "#1F2340" : "#1A1D2E",
        border: "1px solid #2A2D3E",
        borderLeft: `3px solid ${borderColor}`,
        borderRadius: "12px",
      }}
      {...listeners}
      {...attributes}
      layout
      animate={{
        opacity:   isDragging ? 0.3 : 1,
        scale:     isDragging ? 1.05 : 1,
        rotate:    isDragging ? 1.5  : 0,
        boxShadow: isDragging ? "0 20px 40px rgba(0,0,0,0.6)" : "0 2px 8px rgba(0,0,0,0.3)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className={`cursor-grab active:cursor-grabbing select-none overflow-hidden ${shake ? "animate-shake" : ""} ${isDragging ? "drag-ghost" : ""}`}
      onDoubleClick={() => setExpanded((v) => !v)}
    >
      <div className="px-3 pt-3 pb-2">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <p style={{ color: "#F1F5F9" }} className="text-sm font-semibold leading-tight">{customer.name}</p>
          <Badge type={customer.type} />
        </div>
        <div style={{ color: "#64748B" }} className="flex items-center gap-1.5 text-xs mb-1">
          <span>{SERVICE_ICONS[customer.service] || <Scissors size={13} />}</span>
          <span>{customer.service}</span>
        </div>
        <div style={{ color: "#475569" }} className="flex items-center gap-1.5 text-xs mb-2">
          {customer.scheduledAt
            ? <><Calendar size={12} /><span>Scheduled {customer.scheduledAt}</span></>
            : <><Clock size={12} /><span>Joined {customer.joined}</span></>
          }
        </div>
        <div
          style={{ backgroundColor: "rgba(6,182,212,0.1)", color: "#06B6D4" }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold px-2 py-1 rounded-full"
        >
          <span>⏱</span>
          <span>{customer.assignedTo ? `In Service since ${customer.startedAt || customer.joined}` : `${customer.wait} wait`}</span>
        </div>
      </div>

      <motion.div
        initial={false}
        animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
        transition={{ duration: 0.25, ease: [0.34, 1.56, 0.64, 1] }}
        className="overflow-hidden"
      >
        <div style={{ borderTop: "1px solid #2A2D3E", color: "#94A3B8" }} className="px-3 pb-3 pt-2 text-xs space-y-1">
          <p>📞 +91 98765 43210</p>
          <p>⭐ Last visit: Haircut (2 weeks ago)</p>
          <p>💰 Avg spend: ₹850</p>
          {onComplete && (
            <button
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => { e.stopPropagation(); onComplete(customer.id); }}
              style={{ backgroundColor: "#10B981" }}
              className="mt-2 w-full text-xs font-semibold text-white rounded-lg py-1.5 transition-colors hover:opacity-90"
            >
              ✅ Mark Complete
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
