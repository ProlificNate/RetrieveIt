"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import { LayoutDashboard, Package, FileCheck, Users, Shuffle, BarChart3, Settings } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/items", label: "Items", icon: Package },
  { href: "/dashboard/claims", label: "Claims", icon: FileCheck },
  { href: "/dashboard/users", label: "Users", icon: Users },
  { href: "/dashboard/matches", label: "Matches", icon: Shuffle },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-64 min-h-screen flex flex-col" style={{background:"#012c5f"}}>
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center overflow-hidden bg-white p-1 shadow-sm">
            <Image src="/logo.png" alt="RetrieveIt Logo" width={36} height={36} className="object-contain" />
          </div>
          <div>
            <h1 className="text-white font-bold text-lg leading-none">RetrieveIt</h1>
            <p className="text-blue-300 text-xs mt-0.5">Admin Dashboard</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
          return (
            <Link key={href} href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${active ? "text-white" : "text-blue-200 hover:text-white hover:bg-white/10"}`}
              style={active ? {background:"#0796ee"} : {}}>
              <Icon size={18} />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-3 py-2">
          <UserButton afterSignOutUrl="/sign-in" />
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-medium truncate">Admin</p>
            <p className="text-blue-300 text-xs">Administrator</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
