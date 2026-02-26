"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const TYPES    = ["VIRTUAL", "WALKIN", "APPOINTMENT"];
const SERVICES = ["Haircut", "Hair Color", "Facial", "Manicure", "Spa", "Shave"];

export default function AddCustomerModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ name: "", type: "WALKIN", service: "Haircut" });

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
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/30 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 60 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
          className="bg-white rounded-2xl w-full max-w-md p-6"
          style={{ boxShadow: "0 20px 40px rgba(0,0,0,0.20)" }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-neutral-800">Add Customer to Queue</h2>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-neutral-100 rounded-lg transition-colors text-neutral-500"
            >
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1.5 block">
                Customer Name
              </label>
              <input
                autoFocus
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Rahul Sharma"
                className="w-full border border-neutral-200 rounded-xl px-3 py-2.5 text-sm text-neutral-800 outline-none focus:border-[#06B6D4] focus:ring-2 focus:ring-[#06B6D4]/20 transition bg-white"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1.5 block">
                Queue Type
              </label>
              <div className="flex gap-2">
                {TYPES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setForm({ ...form, type: t })}
                    className={`flex-1 text-xs font-semibold py-2 rounded-xl border transition-all duration-200 ${
                      form.type === t
                        ? "bg-[#06B6D4] text-white border-[#06B6D4]"
                        : "border-neutral-200 text-neutral-500 hover:border-neutral-300 bg-white"
                    }`}
                  >
                    {t === "WALKIN" ? "WALK-IN" : t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1.5 block">
                Service
              </label>
              <select
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className="w-full border border-neutral-200 rounded-xl px-3 py-2.5 text-sm text-neutral-800 outline-none focus:border-[#06B6D4] transition bg-white"
              >
                {SERVICES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-[#06B6D4] hover:bg-[#0891B2] text-white font-semibold text-sm py-3 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
            >
              ➕ Add to Queue
            </button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
