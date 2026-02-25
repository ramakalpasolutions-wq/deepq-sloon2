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
import { Undo2, Plus, Scissors, Clock } from "lucide-react";

const TYPE_COLORS = {
  VIRTUAL:     "#3B82F6",
  WALKIN:      "#F59E0B",
  APPOINTMENT: "#8B5CF6",
};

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
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: "#0F1117" }}>
      <LiveBanner />

      {/* ── Header ── */}
      <div className="px-6 pt-6 pb-4">
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: "#F1F5F9" }}>
              Salon Dashboard
              <span className="ml-2 text-sm font-medium" style={{ color: "#06B6D4" }}>
                · Real-Time Queue Management
              </span>
            </h1>
            <p className="text-sm mt-0.5" style={{ color: "#475569" }}>
              Drag and drop customers to assign staff · Real-time updates every second
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={undo}
              title="Undo (Cmd+Z)"
              className="flex items-center gap-1.5 text-sm font-medium rounded-xl px-3 py-2 transition-all duration-200"
              style={{
                backgroundColor: "#1A1D2E",
                border: "1px solid #2A2D3E",
                color: "#94A3B8",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "#F1F5F9"; e.currentTarget.style.borderColor = "#3A3D55"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "#94A3B8"; e.currentTarget.style.borderColor = "#2A2D3E"; }}
            >
              <Undo2 size={15} /> Undo
            </button>

            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-1.5 text-sm font-semibold text-white rounded-xl px-4 py-2 transition-all duration-200 hover:-translate-y-0.5"
              style={{ backgroundColor: "#06B6D4" }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#0891B2"}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#06B6D4"}
            >
              <Plus size={15} /> Add Customer
            </button>
          </div>
        </div>

        {/* Tip banner */}
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-4 rounded-xl px-4 py-2.5 text-sm flex items-center gap-2"
          style={{
            backgroundColor: "rgba(6,182,212,0.08)",
            border: "1px solid rgba(6,182,212,0.2)",
            color: "#06B6D4",
          }}
        >
          <span>⚡</span>
          <span>
            <strong>Try it:</strong> Drag any customer card from the queue and drop it on a staff member to assign them instantly!
          </span>
        </motion.div>
      </div>

      {/* ── Stats ── */}
      <div className="px-6">
        <StatsRow stats={stats} />
      </div>

      {/* ── DnD Canvas ── */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="px-6 pb-6 flex gap-5 flex-col lg:flex-row flex-1">

          {/* Queue panel */}
          <div
            className="w-full lg:w-[280px] flex-shrink-0 p-4"
            style={{
              backgroundColor: "#1A1D2E",
              border: "1px solid #2A2D3E",
              borderRadius: "12px",
            }}
          >
            <ActiveQueue queue={queue} shakeId={shakeId} onComplete={handleComplete} />
          </div>

          {/* Staff panel */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-sm font-semibold" style={{ color: "#94A3B8" }}>
                👥 Staff Assignment
              </span>
              <span className="text-xs" style={{ color: "#475569" }}>(Drop Here)</span>
              <span className="ml-auto text-xs" style={{ color: "#475569" }}>
                {staff.filter((s) => s.status === "AVAILABLE").length} available ·{" "}
                {staff.filter((s) => s.status === "SERVING").length} serving
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {staff.map((s) => (
                <StaffCard
                  key={s.id}
                  staff={s}
                  servedCustomer={serving(s)}
                  onComplete={handleComplete}
                />
              ))}
            </div>

            {/* Panic Button */}
            <div className="mt-6 flex justify-end">
              <AnimatePresence mode="wait">
                {!showPanic ? (
                  <motion.button
                    key="show"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setShowPanic(true)}
                    className="text-xs rounded-xl px-3 py-1.5 transition-all duration-200"
                    style={{
                      color: "#475569",
                      backgroundColor: "transparent",
                      border: "1px solid #2A2D3E",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = "#EF4444"; e.currentTarget.style.borderColor = "rgba(239,68,68,0.3)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = "#475569"; e.currentTarget.style.borderColor = "#2A2D3E"; }}
                  >
                    🔴 Reset Queue Order
                  </motion.button>
                ) : (
                  <motion.button
                    key="countdown"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="text-xs font-bold text-white rounded-xl px-4 py-2 transition-colors"
                    style={{ backgroundColor: "#EF4444" }}
                    onClick={() => { setShowPanic(false); toastWarn("Cancelled", "Queue order preserved"); }}
                  >
                    ⏳ Resetting in {panicCount}s — Click to cancel
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* ── Floating Drag Overlay ── */}
        <DragOverlay dropAnimation={{ duration: 200, easing: "cubic-bezier(0.34,1.56,0.64,1)" }}>
          {activeCard && (
            <div
              className="px-3 py-2 rotate-2 scale-105 pointer-events-none"
              style={{
                backgroundColor: "#1F2340",
                borderRadius: "12px",
                border: "1px solid #2A2D3E",
                borderLeft: `3px solid ${TYPE_COLORS[activeCard.type] || "#3B82F6"}`,
                boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
              }}
            >
              <div className="flex items-center gap-2 mb-1">
                <p className="text-sm font-semibold" style={{ color: "#F1F5F9" }}>
                  {activeCard.name}
                </p>
                <Badge type={activeCard.type} />
              </div>
              <p className="text-xs flex items-center gap-1" style={{ color: "#64748B" }}>
                <Scissors size={11} /> {activeCard.service}
              </p>
              <p className="text-xs font-semibold mt-1 flex items-center gap-1" style={{ color: "#06B6D4" }}>
                <Clock size={11} /> {activeCard.wait}
              </p>
            </div>
          )}
        </DragOverlay>
      </DndContext>

      {/* ── Add Customer Modal ── */}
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
