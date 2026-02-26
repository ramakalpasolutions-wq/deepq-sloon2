"use client";
import { AnimatePresence } from "framer-motion";
import QueueCard from "./QueueCard";

export default function ActiveQueue({ queue, shakeId, onComplete }) {
  const unassigned = queue.filter((c) => !c.assignedTo);
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 mb-1">
        <span className="text-sm font-semibold text-neutral-600">📋 Active Queue</span>
        <span className="text-xs text-neutral-400 font-mono">(Drag to assign)</span>
        <span className="ml-auto text-xs font-bold px-2 py-0.5 rounded-full"
          style={{ backgroundColor: "rgba(6,182,212,0.1)", color: "#06B6D4" }}>
          {unassigned.length} waiting
        </span>
      </div>
      <div className="flex flex-col gap-2.5 max-h-[calc(100vh-260px)] overflow-y-auto pr-1">
        <AnimatePresence mode="popLayout">
          {unassigned.map((customer) => (
            <QueueCard
              key={customer.id}
              customer={customer}
              shake={shakeId === customer.id}
              onComplete={onComplete}
            />
          ))}
        </AnimatePresence>
        {unassigned.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-neutral-400 text-sm gap-2">
            <span className="text-3xl">🎉</span>
            <p className="font-medium">Queue cleared!</p>
            <p className="text-xs">Your first customer is just a tap away!</p>
          </div>
        )}
      </div>
    </div>
  );
}
