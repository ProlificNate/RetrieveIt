import { auth } from "@clerk/nextjs/server";
import { createClient } from "@supabase/supabase-js";
import { BarChart3, Package, CheckCircle, PieChart } from "lucide-react";

async function getSupabase() {
  const { getToken } = await auth();
  const token = await getToken({ template: 'supabase' });
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
    { global: { headers: { Authorization: `Bearer ${token}` } } }
  );
}

export default async function AnalyticsPage() {
  const supabase = await getSupabase();
  const { count: totalItems } = await supabase.from("items").select("*", { count: "exact", head: true });
  const { count: resolvedItems } = await supabase.from("items").select("*", { count: "exact", head: true }).eq("status", "resolved");
  const { data: categoryData } = await supabase.from("items").select("category");

  const categoryCounts = categoryData?.reduce((acc: any, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {}) || {};

  const recoveryRate = totalItems ? Math.round(((resolvedItems || 0) / (totalItems || 1)) * 100) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <p className="text-sm mt-1 text-gray-500">Insights and performance metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 text-blue-800 rounded-xl flex items-center justify-center">
            <Package size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Total Reports</p>
            <p className="text-2xl font-bold text-gray-900">{totalItems || 0}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-green-100 text-green-800 rounded-xl flex items-center justify-center">
            <CheckCircle size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Total Recovered</p>
            <p className="text-2xl font-bold text-gray-900">{resolvedItems || 0}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-100 text-purple-800 rounded-xl flex items-center justify-center">
            <BarChart3 size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Recovery Rate</p>
            <p className="text-2xl font-bold text-gray-900">{recoveryRate}%</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
          <PieChart size={20} className="text-gray-500" />
          Category Breakdown
        </h3>
        {Object.keys(categoryCounts).length === 0 ? (
          <p className="text-center text-gray-500 py-8">No category data available yet.</p>
        ) : (
          <div className="space-y-4">
            {Object.entries(categoryCounts).sort(([, a], [, b]) => (b as number) - (a as number)).map(([category, count]) => (
              <div key={category}>
                <div className="flex justify-between text-sm mb-1 text-gray-700">
                  <span>{category}</span>
                  <span className="font-semibold">{count as React.ReactNode}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${((count as number) / (totalItems || 1)) * 100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}