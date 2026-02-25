"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const TYPES    = ["VIRTUAL", "WALKIN", "APPOINTMENT"];
const SERVICES = ["Haircut", "Hair Color", "Facial", "Manicure", "Spa", "Shave"];

const TYPE_COLORS = {
  VIRTUAL:     "#3B82F6",
  WALKIN:      "#F59E0B",
  APPOINTMENT: "#8B5CF6",
};

export default function AddCustomerModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ name: "", type: "WALKIN", service: "Haircut" });
  const [focused, setFocused] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) return;
    onAdd({
      name:    form.name.trim(),
      type:    form.type,
      service: form.service,
      joined:  new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
      wait:    "2 min",
    });
    onClose();
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
        style={{ backgroundColor: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 60 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
          className="w-full max-w-md p-6"
          style={{
            backgroundColor: "#1A1D2E",
            border: "1px solid #2A2D3E",
            borderRadius: "16px",
            boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold" style={{ color: "#F1F5F9" }}>
              Add Customer to Queue
            </h2>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg transition-colors"
              style={{ color: "#64748B" }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#2A2D3E"; e.currentTarget.style.color = "#F1F5F9"; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "#64748B"; }}
            >
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Name */}
            <div>
              <label
                className="text-xs font-semibold uppercase tracking-wider mb-1.5 block"
                style={{ color: "#64748B" }}
              >
                Customer Name
              </label>
              <input
                autoFocus
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder="e.g. Rahul Sharma"
                className="w-full rounded-xl px-3 py-2.5 text-sm outline-none transition-all duration-200"
                style={{
                  backgroundColor: "#0F1117",
                  border: `1px solid ${focused ? "#06B6D4" : "#2A2D3E"}`,
                  color: "#F1F5F9",
                  boxShadow: focused ? "0 0 0 3px rgba(6,182,212,0.15)" : "none",
                }}
              />
            </div>

            {/* Queue Type */}
            <div>
              <label
                className="text-xs font-semibold uppercase tracking-wider mb-1.5 block"
                style={{ color: "#64748B" }}
              >
                Queue Type
              </label>
              <div className="flex gap-2">
                {TYPES.map((t) => {
                  const active = form.type === t;
                  const color  = TYPE_COLORS[t];
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setForm({ ...form, type: t })}
                      className="flex-1 text-xs font-semibold py-2 rounded-xl transition-all duration-200"
                      style={{
                        backgroundColor: active ? `${color}20` : "#0F1117",
                        border:          `1px solid ${active ? color : "#2A2D3E"}`,
                        color:           active ? color : "#64748B",
                      }}
                    >
                      {t === "WALKIN" ? "WALK-IN" : t}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Service */}
            <div>
              <label
                className="text-xs font-semibold uppercase tracking-wider mb-1.5 block"
                style={{ color: "#64748B" }}
              >
                Service
              </label>
              <select
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className="w-full rounded-xl px-3 py-2.5 text-sm outline-none transition-all duration-200"
                style={{
                  backgroundColor: "#0F1117",
                  border: "1px solid #2A2D3E",
                  color: "#F1F5F9",
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = "#06B6D4"; }}
                onBlur={(e)  => { e.currentTarget.style.borderColor = "#2A2D3E"; }}
              >
                {SERVICES.map((s) => (
                  <option key={s} style={{ backgroundColor: "#1A1D2E", color: "#F1F5F9" }}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full text-white font-semibold text-sm py-3 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
              style={{ backgroundColor: "#06B6D4" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#0891B2";
                e.currentTarget.style.boxShadow = "0 0 20px rgba(6,182,212,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#06B6D4";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              ➕ Add to Queue
            </button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
