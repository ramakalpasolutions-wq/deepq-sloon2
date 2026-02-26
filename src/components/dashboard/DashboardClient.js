"use client";
import { useState, useEffect, useCallback } from "react";
import {
  DndContext, DragOverlay, PointerSensor, TouchSensor,
  useSensor, useSensors, closestCenter,
} from "@dnd-kit/core";
import { motion, AnimatePresence } from "framer-motion";
import { useQueueStore }       from "@/hooks/useQueueStore";
import StatsRow                from "./StatsRow";
import ActiveQueue             from "@/components/queue/ActiveQueue";
import StaffCard               from "@/components/staff/StaffCard";
import AddCustomerModal        from "./AddCustomerModal";
import LiveBanner              from "@/components/ui/LiveBanner";
import Badge                   from "@/components/ui/Badge";
import { toastSuccess, toastWarn, toastError } from "@/components/ui/Toast";
import { QUEUE_TYPES }         from "@/lib/constants";
import { Undo2, Plus, Scissors, Clock } from "lucide-react";

export default function DashboardClient() {
  const { queue, staff, stats, assignCustomer, completeService, addCustomer, undo } = useQueueStore();
  const [activeCard, setActiveCard] = useState(null);
  const [shakeId,    setShakeId]    = useState(null);
  const [showModal,  setShowModal]  = useState(false);
  const [showPanic,  setShowPanic]  = useState(false);
  const [panicCount, setPanicCount] = useState(3);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor,   { activationConstraint: { delay: 800, tolerance: 5 } })
  );

  useEffect(() => {
    const fn = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "z") {
        undo();
        toastWarn("Undo", "Last action reversed");
      }
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [undo]);

  useEffect(() => {
    if (!showPanic) { setPanicCount(3); return; }
    if (panicCount === 0) { setShowPanic(false); setPanicCount(3); return; }
    const id = setTimeout(() => setPanicCount((c) => c - 1), 1000);
    return () => clearTimeout(id);
  }, [showPanic, panicCount]);

  function handleDragStart({ active }) {
    setActiveCard(queue.find((c) => c.id === active.id) || null);
  }

  function handleDragEnd({ active, over }) {
    setActiveCard(null);
    if (!over) return;
    const customer    = queue.find((c) => c.id === active.id);
    const targetStaff = staff.find((s) => s.id === over.id);
    if (!customer || !targetStaff) return;
    if (targetStaff.status === "SERVING") {
      setShakeId(active.id);
      setTimeout(() => setShakeId(null), 600);
      toastError(`Can't assign to ${targetStaff.name}`, "They're currently serving a customer.");
      return;
    }
    assignCustomer(active.id, over.id);
    toastSuccess(`${customer.name} → ${targetStaff.name}`, `${customer.service} · ${customer.wait} wait`);
  }

  function handleComplete(customerId) {
    const customer = queue.find((c) => c.id === customerId);
    completeService(customerId);
    toastSuccess("Service complete! 🎉", customer ? `${customer.name} — ${customer.service}` : "");
  }

  const serving = useCallback(
    (s) => queue.find((c) => c.id === s.serving) || null,
    [queue]
  );

  return (
    <div className="flex flex-col min-h-screen bg-[#F9FAFB]">
      <LiveBanner />

      {/* Header */}
      <div className="px-6 pt-6 pb-4">
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-bold text-neutral-900">
              Salon Dashboard
              <span className="ml-2 text-sm font-medium text-[#06B6D4]">· Real-Time Queue Management</span>
            </h1>
            <p className="text-sm text-neutral-400 mt-0.5">
              Drag and drop customers to assign staff · Real-time updates every second
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={undo}
              title="Undo (Cmd+Z)"
              className="flex items-center gap-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-800 border border-neutral-200 hover:border-neutral-300 rounded-xl px-3 py-2 transition-all duration-200"
            >
              <Undo2 size={15} /> Undo
            </button>
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-1.5 text-sm font-semibold text-white bg-[#06B6D4] hover:bg-[#0891B2] rounded-xl px-4 py-2 transition-all duration-200 hover:-translate-y-0.5"
            >
              <Plus size={15} /> Add Customer
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-4 bg-cyan-50 border border-cyan-200 rounded-xl px-4 py-2.5 text-sm text-cyan-700 flex items-center gap-2"
        >
          <span>⚡</span>
          <span>
            <strong>Try it:</strong> Drag any customer card from the queue and drop it on a staff member to assign them instantly!
          </span>
        </motion.div>
      </div>

      {/* Stats */}
      <div className="px-6">
        <StatsRow stats={stats} />
      </div>

      {/* DnD Canvas */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="px-6 pb-6 flex gap-5 flex-col lg:flex-row flex-1">

          {/* Queue panel */}
          <div className="w-full lg:w-[280px] flex-shrink-0 bg-white rounded-xl border border-neutral-200 p-4 shadow-sm">
            <ActiveQueue queue={queue} shakeId={shakeId} onComplete={handleComplete} />
          </div>

          {/* Staff panel */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-sm font-semibold text-neutral-600">👥 Staff Assignment</span>
              <span className="text-xs text-neutral-400">(Drop Here)</span>
              <span className="ml-auto text-xs text-neutral-400">
                {staff.filter((s) => s.status === "AVAILABLE").length} available ·{" "}
                {staff.filter((s) => s.status === "SERVING").length} serving
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {staff.map((s) => (
                <StaffCard key={s.id} staff={s} servedCustomer={serving(s)} onComplete={handleComplete} />
              ))}
            </div>

            {/* Panic Button */}
            <div className="mt-6 flex justify-end">
              <AnimatePresence mode="wait">
                {!showPanic ? (
                  <motion.button
                    key="show"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    onClick={() => setShowPanic(true)}
                    className="text-xs text-neutral-400 hover:text-red-500 border border-neutral-200 hover:border-red-200 rounded-xl px-3 py-1.5 transition-all duration-200"
                  >
                    🔴 Reset Queue Order
                  </motion.button>
                ) : (
                  <motion.button
                    key="countdown"
                    initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
                    className="text-xs font-bold text-white bg-red-500 hover:bg-red-600 rounded-xl px-4 py-2 transition-colors"
                    onClick={() => { setShowPanic(false); toastWarn("Cancelled", "Queue order preserved"); }}
                  >
                    ⏳ Resetting in {panicCount}s — Click to cancel
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Drag Overlay */}
        <DragOverlay dropAnimation={{ duration: 200, easing: "cubic-bezier(0.34,1.56,0.64,1)" }}>
          {activeCard && (
            <div
              className="bg-white px-3 py-2 rotate-2 scale-105 pointer-events-none"
              style={{
                borderRadius: "12px",
                border: "1px solid #E5E7EB",
                borderLeft: `3px solid ${QUEUE_TYPES[activeCard.type]?.color || "#3B82F6"}`,
                boxShadow: "0 20px 40px rgba(0,0,0,0.20)",
              }}
            >
              <div className="flex items-center gap-2 mb-1">
                <p className="text-sm font-semibold text-neutral-800">{activeCard.name}</p>
                <Badge type={activeCard.type} />
              </div>
              <p className="text-xs text-neutral-500 flex items-center gap-1">
                <Scissors size={11} /> {activeCard.service}
              </p>
              <p className="text-xs text-[#06B6D4] font-semibold mt-1 flex items-center gap-1">
                <Clock size={11} /> {activeCard.wait}
              </p>
            </div>
          )}
        </DragOverlay>
      </DndContext>

      <AnimatePresence>
        {showModal && (
          <AddCustomerModal
            onClose={() => setShowModal(false)}
            onAdd={(d) => {
              addCustomer(d);
              toastSuccess("Customer added!", `${d.name} joined the queue`);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
