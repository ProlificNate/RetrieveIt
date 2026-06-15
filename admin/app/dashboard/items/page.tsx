import Link from "next/link";
import { formatDate, truncate } from "@/lib/utils";
import { Eye, Check, X, Trash2 } from "lucide-react";
import { supabaseAdmin } from "@/lib/supabase";

async function getItems(search?: string, type?: string, status?: string) {
  try {
    let q = supabaseAdmin.from("items").select("*,users(full_name,email)").order("created_at",{ascending:false}).limit(50);
    if (search) q = q.ilike("title",`%${search}%`);
    if (type && type !== "all") q = q.eq("type",type);
    if (status && status !== "all") q = q.eq("status",status);
    const { data } = await q;
    return data ?? [];
  } catch { return []; }
}

const statusColors: Record<string,{bg:string;text:string}> = {
  active:{bg:"#DCFCE7",text:"#16A34A"},
  pending_review:{bg:"#FEF3C7",text:"#D97706"},
  resolved:{bg:"#DBEAFE",text:"#1D4ED8"},
  rejected:{bg:"#FEE2E2",text:"#DC2626"},
};

export default async function ItemsPage({ searchParams }: { searchParams: Promise<{search?:string;type?:string;status?:string}> }) {
  const params = await searchParams;
  const items = await getItems(params.search, params.type, params.status);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{color:"#111827"}}>Items</h1>
          <p className="text-sm mt-1" style={{color:"#6B7280"}}>{items.length} items found</p>
        </div>
      </div>

      <div className="rounded-xl shadow-sm border overflow-hidden" style={{background:"#FFFFFF",borderColor:"#E5E7EB"}}>
        <div className="p-4 border-b flex gap-3 flex-wrap" style={{borderColor:"#E5E7EB"}}>
          <form className="flex gap-3 flex-wrap w-full">
            <input name="search" defaultValue={params.search} placeholder="Search items..." className="border rounded-lg px-3 py-2 text-sm flex-1 min-w-48 focus:outline-none focus:ring-2 focus:ring-blue-500" style={{borderColor:"#E5E7EB"}} />
            <select name="type" defaultValue={params.type||"all"} className="border rounded-lg px-3 py-2 text-sm focus:outline-none" style={{borderColor:"#E5E7EB"}}>
              <option value="all">All Types</option>
              <option value="lost">Lost</option>
              <option value="found">Found</option>
            </select>
            <select name="status" defaultValue={params.status||"all"} className="border rounded-lg px-3 py-2 text-sm focus:outline-none" style={{borderColor:"#E5E7EB"}}>
              <option value="all">All Statuses</option>
              <option value="pending_review">Pending Review</option>
              <option value="active">Active</option>
              <option value="resolved">Resolved</option>
              <option value="rejected">Rejected</option>
            </select>
            <button type="submit" className="px-4 py-2 rounded-lg text-sm font-medium text-white" style={{background:"#0C449F"}}>Filter</button>
          </form>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead style={{background:"#F9FAFB"}}>
              <tr>
                {["Title","Type","Category","Location","Submitted By","Date","Status","Actions"].map(h => (
                  <th key={h} className="px-4 py-3 text-left font-semibold" style={{color:"#374151"}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr><td colSpan={8} className="px-4 py-12 text-center" style={{color:"#6B7280"}}>No items found</td></tr>
              ) : items.map((item: any) => {
                const sc = statusColors[item.status] ?? {bg:"#F3F4F6",text:"#6B7280"};
                return (
                  <tr key={item.id} className="border-t hover:bg-gray-50 transition-colors" style={{borderColor:"#E5E7EB"}}>
                    <td className="px-4 py-3 font-medium" style={{color:"#111827"}}>{truncate(item.title,35)}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{background:item.type==="lost"?"#FEF3C7":"#DBEAFE",color:item.type==="lost"?"#D97706":"#1D4ED8"}}>{item.type}</span>
                    </td>
                    <td className="px-4 py-3" style={{color:"#6B7280"}}>{item.category}</td>
                    <td className="px-4 py-3" style={{color:"#6B7280"}}>{truncate(item.location,25)}</td>
                    <td className="px-4 py-3" style={{color:"#6B7280"}}>{item.users?.full_name ?? ""}</td>
                    <td className="px-4 py-3" style={{color:"#6B7280"}}>{formatDate(item.created_at)}</td>
                    <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{background:sc.bg,color:sc.text}}>{item.status.replace("_"," ")}</span></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Link href={`/dashboard/items/${item.id}`} className="p-1.5 rounded hover:bg-gray-100 transition-colors" title="View"><Eye size={16} style={{color:"#6B7280"}} /></Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
