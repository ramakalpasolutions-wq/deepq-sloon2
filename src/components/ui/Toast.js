import toast from "react-hot-toast";

const ToastBox = ({ emoji, title, sub }) => (
  <div className="flex items-start gap-3 bg-[#1F2937] text-[#F9FAFB] rounded-card px-4 py-3 shadow-dragging animate-slide-in min-w-[260px]">
    <span className="text-lg">{emoji}</span>
    <div>
      <p className="text-sm font-semibold">{title}</p>
      {sub && <p className="text-xs text-neutral-400 mt-0.5">{sub}</p>}
    </div>
  </div>
);

export const toastSuccess = (title, sub) => toast.custom(() => <ToastBox emoji="✅" title={title} sub={sub} />);
export const toastWarn    = (title, sub) => toast.custom(() => <ToastBox emoji="⚠️" title={title} sub={sub} />);
export const toastError   = (title, sub) => toast.custom(() => <ToastBox emoji="❌" title={title} sub={sub} />);
