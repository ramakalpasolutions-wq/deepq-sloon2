"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Zap } from "lucide-react";

const NAV_ITEMS = [
  { href: "/dashboard",    label: "Dashboard"    },
  { href: "/mobile-app",   label: "Mobile App"   },
  { href: "/onboarding",   label: "Onboarding"   },
  { href: "/interactions", label: "Interactions" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <nav style={{ backgroundColor: "#13151F", borderBottom: "1px solid #2A2D3E" }}
      className="sticky top-0 z-50 h-14 flex items-center justify-between px-6">
      <Link href="/dashboard" className="flex items-center gap-2 select-none">
        <Zap size={20} color="#06B6D4" fill="#06B6D4" />
        <span style={{ color: "#F1F5F9" }} className="font-bold text-lg">DeepQ</span>
        <span style={{ background: "rgba(6,182,212,0.15)", color: "#06B6D4" }}
          className="text-xs font-semibold px-2 py-0.5 rounded-full ml-1">Pro</span>
      </Link>
      <div className="flex items-center gap-1">
        {NAV_ITEMS.map(({ href, label }) => (
          <Link key={href} href={href}
            style={pathname === href
              ? { backgroundColor: "#06B6D4", color: "#fff" }
              : { color: "#94A3B8" }}
            className="px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 hover:text-white">
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
