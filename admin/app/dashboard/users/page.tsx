import { formatDate } from "@/lib/utils";
import Link from "next/link";
import { Eye } from "lucide-react";
import { supabaseAdmin } from "@/lib/supabase";

async function getUsers(search?: string, role?: string) {
  let q = supabaseAdmin.from("users").select("*").order("created_at",{ascending:false}).limit(50);
  if (search) q = q.ilike("full_name","%"+search+"%");
  if (role && role !== "all") q = q.eq("role",role);
  const { data } = await q;
  return data ?? [];
}

export default async function UsersPage({ searchParams }: { searchParams: Promise<{search?:string;role?:string}> }) {
  const params = await searchParams;
  const users = await getUsers(params.search, params.role);
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-gray-900">Users</h1><p className="text-sm mt-1 text-gray-500">{users.length} users registered</p></div>
      <div className="rounded-xl shadow-sm border border-gray-200 bg-white overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <form className="flex gap-3 flex-wrap">
            <input name="search" defaultValue={params.search} placeholder="Search by name..." className="border border-gray-200 rounded-lg px-3 py-2 text-sm flex-1 min-w-48 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
            <select name="role" defaultValue={params.role||"all"} className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none">
              <option value="all">All Roles</option>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
            <button type="submit" className="px-4 py-2 rounded-lg text-sm font-medium text-white" style={{background:"#0C449F"}}>Filter</button>
          </form>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>{["Name","Email","Role","Status","Joined","Actions"].map(h=><th key={h} className="px-4 py-3 text-left font-semibold text-gray-700">{h}</th>)}</tr>
            </thead>
            <tbody>
              {users.length===0 ? <tr><td colSpan={6} className="px-4 py-12 text-center text-gray-400">No users found</td></tr>
              : users.map((u:any)=>(
                <tr key={u.id} className="border-t border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0" style={{background:"#0C449F"}}>{(u.full_name||u.email||"?")[0].toUpperCase()}</div>
                      <span className="font-medium text-gray-900">{u.full_name||""}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{u.email}</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{background:u.role==="admin"?"#0C449F":"#F3F4F6",color:u.role==="admin"?"#fff":"#374151"}}>{u.role}</span></td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{background:u.is_suspended?"#FEE2E2":"#DCFCE7",color:u.is_suspended?"#DC2626":"#16A34A"}}>{u.is_suspended?"Suspended":"Active"}</span></td>
                  <td className="px-4 py-3 text-gray-500">{formatDate(u.created_at)}</td>
                  <td className="px-4 py-3"><Link href={"/dashboard/users/"+u.id} className="p-1.5 rounded hover:bg-gray-100 inline-block"><Eye size={16} className="text-gray-500"/></Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}