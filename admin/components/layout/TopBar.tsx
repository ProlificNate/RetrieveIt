"use client";
import { usePathname } from "next/navigation";
import { Bell } from "lucide-react";

const titles: Record<string,string> = {
  "/dashboard":"Overview",
  "/dashboard/items":"Items Management",
  "/dashboard/claims":"Claims Management",
  "/dashboard/users":"Users Management",
  "/dashboard/matches":"Matches",
  "/dashboard/analytics":"Analytics",
};

export default function TopBar() {
  const pathname = usePathname();
  const title = Object.entries(titles).reverse().find(([k]) => pathname.startsWith(k))?.[1] ?? "Dashboard";
  return (
    <header className="h-16 border-b flex items-center justify-between px-6" style={{borderColor:"#E5E7EB",background:"#FFFFFF"}}>
      <h2 className="text-lg font-semibold" style={{color:"#111827"}}>{title}</h2>
      <div className="flex items-center gap-3">
        <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
          <Bell size={20} style={{color:"#6B7280"}} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{background:"#DC2626"}}></span>
        </button>
      </div>
    </header>
  );
}
