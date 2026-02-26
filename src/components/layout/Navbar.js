"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Zap } from "lucide-react";
import clsx from "clsx";

const NAV_ITEMS = [
  { href: "/dashboard",    label: "Dashboard"    },
  { href: "/mobile-app",   label: "Mobile App"   },
  { href: "/onboarding",   label: "Onboarding"   },
  { href: "/interactions", label: "Interactions" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <nav className="sticky top-0 z-50 h-14 bg-white/80 backdrop-blur border-b border-neutral-200 flex items-center justify-between px-6 shadow-sm">
      <Link href="/dashboard" className="flex items-center gap-2 select-none">
        <Zap size={20} color="#06B6D4" fill="#06B6D4" />
        <span className="font-bold text-lg text-neutral-900">DeepQ</span>
        <span className="text-xs font-semibold px-2 py-0.5 rounded-full ml-1"
          style={{ backgroundColor: "rgba(6,182,212,0.1)", color: "#06B6D4" }}>Pro</span>
      </Link>
      <div className="flex items-center gap-1">
        {NAV_ITEMS.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={clsx(
              "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200",
              pathname === href
                ? "bg-[#06B6D4] text-white"
                : "text-neutral-500 hover:text-neutral-800 hover:bg-neutral-100"
            )}
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
