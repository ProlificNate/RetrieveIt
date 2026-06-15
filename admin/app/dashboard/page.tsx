import StatCard from "@/components/dashboard/StatCard";
import MonthlyChart from "@/components/dashboard/MonthlyChart";
import { Users, Package, Search, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { formatRelativeTime } from "@/lib/utils";
import { supabaseAdmin } from "@/lib/supabase";

async function getStats() {
  try {
    const [users, lost, found, resolved, pendingClaims, pendingItems] = await Promise.all([
      supabaseAdmin.from("users").select("*", { count: "exact", head: true }),
      supabaseAdmin.from("items").select("*", { count: "exact", head: true }).eq("type","lost"),
      supabaseAdmin.from("items").select("*", { count: "exact", head: true }).eq("type","found"),
      supabaseAdmin.from("items").select("*", { count: "exact", head: true }).eq("status","resolved"),
      supabaseAdmin.from("claims").select("*", { count: "exact", head: true }).eq("status","pending"),
      supabaseAdmin.from("items").select("*", { count: "exact", head: true }).eq("status","pending_review"),
    ]);
    return {
      total_users: users.count ?? 0,
      total_lost: lost.count ?? 0,
      total_found: found.count ?? 0,
      total_resolved: resolved.count ?? 0,
      pending_claims: pendingClaims.count ?? 0,
      pending_items: pendingItems.count ?? 0,
    };
  } catch { return { total_users:0,total_lost:0,total_found:0,total_resolved:0,pending_claims:0,pending_items:0 }; }
}

async function getRecentActivity() {
  try {
    const { data } = await supabaseAdmin.from("items").select("id,title,type,status,created_at,users(full_name)").order("created_at",{ascending:false}).limit(8);
    return data ?? [];
  } catch { return []; }
}

export default async function DashboardPage() {
  const [stats, activity] = await Promise.all([getStats(), getRecentActivity()]);
  const monthlyData = [
    {month:"2024-10",lost_count:12,found_count:8,resolved_count:5},
    {month:"2024-11",lost_count:18,found_count:14,resolved_count:9},
    {month:"2024-12",lost_count:25,found_count:19,resolved_count:14},
    {month:"2025-01",lost_count:22,found_count:17,resolved_count:11},
    {month:"2025-02",lost_count:31,found_count:24,resolved_count:18},
    {month:"2025-03",lost_count:28,found_count:21,resolved_count:15},
  ];

  const statCards = [
    {title:"Total Users",value:stats.total_users,icon:<Users size={22}/>,color:"#0796ee"},
    {title:"Lost Items",value:stats.total_lost,icon:<Package size={22}/>,color:"#F59E0B"},
    {title:"Found Items",value:stats.total_found,icon:<Search size={22}/>,color:"#012c5f"},
    {title:"Recovered",value:stats.total_resolved,icon:<CheckCircle size={22}/>,color:"#16A34A"},
    {title:"Pending Claims",value:stats.pending_claims,icon:<Clock size={22}/>,color:"#F59E0B"},
    {title:"Needs Review",value:stats.pending_items,icon:<AlertCircle size={22}/>,color:"#DC2626"},
  ];

  const statusColors: Record<string,string> = {
    active:"#16A34A",pending_review:"#F59E0B",resolved:"#0796ee",rejected:"#DC2626"
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{color:"#111827"}}>Overview</h1>
        <p className="text-sm mt-1" style={{color:"#6B7280"}}>RetrieveIt Lost &amp; Found management at a glance</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statCards.map(s => <StatCard key={s.title} {...s} />)}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <MonthlyChart data={monthlyData} />
        </div>
        <div className="rounded-xl p-6 shadow-sm border" style={{background:"#FFFFFF",borderColor:"#E5E7EB"}}>
          <h3 className="text-base font-semibold mb-4" style={{color:"#111827"}}>Recent Activity</h3>
          <div className="space-y-3">
            {activity.length === 0 ? (
              <p className="text-sm text-center py-8" style={{color:"#6B7280"}}>No activity yet</p>
            ) : activity.map((item: any) => (
              <div key={item.id} className="flex items-start gap-3 pb-3 border-b last:border-0" style={{borderColor:"#E5E7EB"}}>
                <span className="px-2 py-0.5 rounded-full text-xs font-semibold text-white shrink-0 mt-0.5"
                  style={{background: item.type==="lost"?"#F59E0B":"#0796ee"}}>
                  {item.type.toUpperCase()}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate" style={{color:"#111827"}}>{item.title}</p>
                  <p className="text-xs mt-0.5" style={{color:"#6B7280"}}>{formatRelativeTime(item.created_at)}</p>
                </div>
                <span className="text-xs font-medium px-2 py-0.5 rounded-full shrink-0"
                  style={{color:statusColors[item.status]||"#6B7280",background:`${statusColors[item.status]||"#6B7280"}15`}}>
                  {item.status.replace("_"," ")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
