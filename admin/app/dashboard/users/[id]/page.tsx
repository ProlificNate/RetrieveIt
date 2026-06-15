import { supabaseAdmin } from "@/lib/supabase";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import { ArrowLeft, Mail, Shield, Calendar } from "lucide-react";

export default async function UserDetailPage({ params }: { params: Promise<{id:string}> }) {
  const { id } = await params;
  const [{ data: user }, { data: items }] = await Promise.all([
    supabaseAdmin.from("users").select("*").eq("id",id).single(),
    supabaseAdmin.from("items").select("*").eq("user_id",id).order("created_at",{ascending:false}).limit(10),
  ]);
  if (!user) return <div className="p-6 text-center text-gray-500">User not found</div>;
  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/dashboard/users" className="p-2 rounded-lg hover:bg-gray-100"><ArrowLeft size={20} className="text-gray-500"/></Link>
        <h1 className="text-2xl font-bold text-gray-900">User Profile</h1>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold" style={{background:"#0C449F"}}>{(user.full_name||user.email||"?")[0].toUpperCase()}</div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">{user.full_name||"No name"}</h2>
            <p className="text-gray-500 text-sm">{user.email}</p>
            <div className="flex gap-2 mt-1">
              <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{background:user.role==="admin"?"#0C449F":"#F3F4F6",color:user.role==="admin"?"#fff":"#374151"}}>{user.role}</span>
              <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{background:user.is_suspended?"#FEE2E2":"#DCFCE7",color:user.is_suspended?"#DC2626":"#16A34A"}}>{user.is_suspended?"Suspended":"Active"}</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 border-t border-gray-100 pt-4">
          <div className="flex items-center gap-2"><Mail size={15}/>{user.email}</div>
          <div className="flex items-center gap-2"><Shield size={15}/>{user.role}</div>
          <div className="flex items-center gap-2"><Calendar size={15}/>Joined {formatDate(user.created_at)}</div>
        </div>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100"><h3 className="font-semibold text-gray-900">Their Posts ({items?.length??0})</h3></div>
        <div className="divide-y divide-gray-100">
          {(!items||items.length===0) ? <p className="p-6 text-center text-gray-400 text-sm">No items posted yet</p>
          : items.map((item:any)=>(
            <div key={item.id} className="flex items-center gap-3 px-6 py-3">
              <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{background:item.type==="lost"?"#FEF3C7":"#DBEAFE",color:item.type==="lost"?"#D97706":"#1D4ED8"}}>{item.type}</span>
              <span className="flex-1 text-sm font-medium text-gray-900">{item.title}</span>
              <span className="text-xs text-gray-400">{formatDate(item.created_at)}</span>
              <Link href={"/dashboard/items/"+item.id} className="text-xs text-blue-600 hover:underline">View</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}