"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import type { MonthlyStats } from "@/types";

export default function MonthlyChart({ data }: { data: MonthlyStats[] }) {
  const formatted = data.map(d => ({
    ...d,
    month: new Date(d.month + "-01").toLocaleDateString("en-US", { month: "short", year: "2-digit" }),
  }));
  return (
    <div className="rounded-xl p-6 shadow-sm border" style={{background:"#FFFFFF",borderColor:"#E5E7EB"}}>
      <h3 className="text-base font-semibold mb-4" style={{color:"#111827"}}>Monthly Reports</h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={formatted} margin={{ top:5, right:20, left:0, bottom:5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="month" tick={{fontSize:12,fill:"#6B7280"}} />
          <YAxis tick={{fontSize:12,fill:"#6B7280"}} />
          <Tooltip contentStyle={{borderRadius:"8px",border:"1px solid #E5E7EB"}} />
          <Legend wrapperStyle={{fontSize:"12px"}} />
          <Bar dataKey="lost_count" name="Lost" fill="#F59E0B" radius={[4,4,0,0]} />
          <Bar dataKey="found_count" name="Found" fill="#0C449F" radius={[4,4,0,0]} />
          <Bar dataKey="resolved_count" name="Resolved" fill="#16A34A" radius={[4,4,0,0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
