import { formatDate, truncate } from "@/lib/utils";
import Link from "next/link";
import { Eye } from "lucide-react";
import { supabaseAdmin } from "@/lib/supabase";

async function getClaims(status?: string) {
  let q = supabaseAdmin.from("claims").select("*,items(title,type,image_url),users(full_name,email)").order("created_at",{ascending:false}).limit(50);
  if (status && status !== "all") q = q.eq("status",status);
  const { data } = await q;
  return data ?? [];
}

const sc: Record<string,{bg:string;text:string}> = {
  pending:{bg:"#FEF3C7",text:"#D97706"},
  approved:{bg:"#DCFCE7",text:"#16A34A"},
  rejected:{bg:"#FEE2E2",text:"#DC2626"},
};

export default async function ClaimsPage({ searchParams }: { searchParams: Promise<{status?:string}> }) {
  const params = await searchParams;
  const claims = await getClaims(params.status);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Claims</h1>
        <p className="text-sm mt-1 text-gray-500">{claims.length} claims total</p>
      </div>
      <div className="rounded-xl shadow-sm border border-gray-200 bg-white overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <form className="flex gap-3">
            <select name="status" defaultValue={params.status||"all"} className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
            <button type="submit" className="px-4 py-2 rounded-lg text-sm font-medium text-white" style={{background:"#0C449F"}}>Filter</button>
          </form>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>{["Item","Claimant","Message","Submitted","Status","Actions"].map(h=><th key={h} className="px-4 py-3 text-left font-semibold text-gray-700">{h}</th>)}</tr>
            </thead>
            <tbody>
              {claims.length === 0 ? <tr><td colSpan={6} className="px-4 py-12 text-center text-gray-400">No claims found</td></tr>
              : claims.map((c:any) => (
                <tr key={c.id} className="border-t border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium text-gray-900">{truncate(c.items?.title??'',30)}</p>
                      <span className="text-xs px-1.5 py-0.5 rounded font-medium" style={{background:c.items?.type==='lost'?'#FEF3C7':'#DBEAFE',color:c.items?.type==='lost'?'#D97706':'#1D4ED8'}}>{c.items?.type??''}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{c.users?.full_name??''}</td>
                  <td className="px-4 py-3 text-gray-500">{truncate(c.message??'',40)}</td>
                  <td className="px-4 py-3 text-gray-500">{formatDate(c.created_at)}</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{background:sc[c.status]?.bg,color:sc[c.status]?.text}}>{c.status}</span></td>
                  <td className="px-4 py-3"><Link href={"/dashboard/claims/"+c.id} className="p-1.5 rounded hover:bg-gray-100 inline-block"><Eye size={16} className="text-gray-500"/></Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}