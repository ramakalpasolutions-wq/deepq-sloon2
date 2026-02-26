"use client";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { motion } from "framer-motion";
import { useState } from "react";
import Badge from "@/components/ui/Badge";
import { QUEUE_TYPES } from "@/lib/constants";
import { Scissors, Clock, Calendar, Droplets, Sparkles } from "lucide-react";

const SERVICE_ICONS = {
  "Haircut":    <Scissors size={13} />,
  "Hair Color": <Droplets size={13} />,
  "Facial":     <Sparkles size={13} />,
  "Manicure":   <Sparkles size={13} />,
  "Spa":        <Sparkles size={13} />,
  "Shave":      <Scissors size={13} />,
};

export default function QueueCard({ customer, onComplete, shake }) {
  const [expanded, setExpanded] = useState(false);
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: customer.id,
    data: { customer },
  });

  const borderColor = QUEUE_TYPES[customer.type]?.color || "#3B82F6";

  return (
    <motion.div
      ref={setNodeRef}
      style={{
        transform: CSS.Translate.toString(transform),
        zIndex: isDragging ? 999 : 1,
        borderLeft: `3px solid ${borderColor}`,
        border: "1px solid #E5E7EB",
        borderLeft: `3px solid ${borderColor}`,
        borderRadius: "12px",
        backgroundColor: "#ffffff",
      }}
      {...listeners}
      {...attributes}
      layout
      animate={{
        opacity:   isDragging ? 0.35 : 1,
        scale:     isDragging ? 1.06  : 1,
        rotate:    isDragging ? 1.5   : 0,
        boxShadow: isDragging
          ? "0 20px 40px rgba(0,0,0,0.20)"
          : "0 2px 8px rgba(0,0,0,0.06)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className={`cursor-grab active:cursor-grabbing select-none overflow-hidden ${shake ? "animate-shake" : ""} ${isDragging ? "drag-ghost" : ""}`}
      onDoubleClick={() => setExpanded((v) => !v)}
    >
      <div className="px-3 pt-3 pb-2">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <p className="text-sm font-semibold text-neutral-800 leading-tight">{customer.name}</p>
          <Badge type={customer.type} />
        </div>
        <div className="flex items-center gap-1.5 text-neutral-500 text-xs mb-1">
          <span className="text-neutral-400">{SERVICE_ICONS[customer.service] || <Scissors size={13} />}</span>
          <span>{customer.service}</span>
        </div>
        <div className="flex items-center gap-1.5 text-neutral-400 text-xs mb-2">
          {customer.scheduledAt
            ? <><Calendar size={12} /><span>Scheduled {customer.scheduledAt}</span></>
            : <><Clock size={12} /><span>Joined {customer.joined}</span></>
          }
        </div>
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-2 py-1 rounded-full bg-cyan-50 text-cyan-600">
          <span>⏱</span>
          <span>
            {customer.assignedTo
              ? `In Service since ${customer.startedAt || customer.joined}`
              : `${customer.wait} wait`}
          </span>
        </div>
      </div>

      <motion.div
        initial={false}
        animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
        transition={{ duration: 0.25, ease: [0.34, 1.56, 0.64, 1] }}
        className="overflow-hidden"
      >
        <div className="px-3 pb-3 border-t border-neutral-100 pt-2 text-xs text-neutral-500 space-y-1">
          <p>📞 +91 98765 43210</p>
          <p>⭐ Last visit: Haircut (2 weeks ago)</p>
          <p>💰 Avg spend: ₹850</p>
          <p>❤ Preferred: Priya Patel</p>
          {onComplete && (
            <button
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => { e.stopPropagation(); onComplete(customer.id); }}
              className="mt-2 w-full text-xs font-semibold bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg py-1.5 transition-colors"
            >
              ✅ Mark Complete
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
