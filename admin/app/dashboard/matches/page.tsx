import { formatDate } from "@/lib/utils";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { supabaseAdmin } from "@/lib/supabase";
import { RunMatchingButton } from "@/components/RunMatchingButton";

async function getMatches(status?: string) {
  let q = supabaseAdmin.from("matches").select("*, lost_item:lost_item_id(*), found_item:found_item_id(*)").order("score", { ascending: false }).limit(50);
  if (status && status !== "all") q = q.eq("status", status);
  const { data } = await q;
  return data ?? [];
}

export default async function MatchesPage({ searchParams }: { searchParams: Promise<{status?:string}> }) {
  const params = await searchParams;
  const matches = await getMatches(params.status);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Matches</h1>
          <p className="text-sm mt-1 text-gray-500">Auto-generated possible matches between lost and found items</p>
        </div>
        <RunMatchingButton />
      </div>

      <div className="rounded-xl shadow-sm border border-gray-200 bg-white overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <form className="flex gap-3">
            <select name="status" defaultValue={params.status||"all"} className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none">
              <option value="all">All Matches</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="dismissed">Dismissed</option>
            </select>
            <button type="submit" className="px-4 py-2 rounded-lg text-sm font-medium text-white" style={{background:"#0C449F"}}>Filter</button>
          </form>
        </div>
        <div className="p-4 space-y-4">
          {matches.length === 0 ? (
            <p className="py-12 text-center text-gray-400">No matches found</p>
          ) : (
            matches.map((m: any) => (
              <div key={m.id} className="border border-gray-200 rounded-lg p-4 flex flex-col md:flex-row gap-6 items-center bg-gray-50">
                <div className="flex-1 w-full bg-white p-4 rounded border border-gray-100 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-bold rounded-bl">LOST</div>
                  <h3 className="font-semibold text-gray-900 mb-1 pr-10">{m.lost_item?.title || "Unknown"}</h3>
                  <p className="text-sm text-gray-500 mb-2">{m.lost_item?.category} • {formatDate(m.lost_item?.date_occurred)}</p>
                  <p className="text-xs text-gray-600 truncate">{m.lost_item?.location}</p>
                  <Link href={`/dashboard/items/${m.lost_item_id}`} className="mt-3 text-sm text-blue-600 flex items-center gap-1 hover:underline"><ExternalLink size={14}/> View Item</Link>
                </div>

                <div className="flex flex-col items-center shrink-0">
                  <div className="w-16 h-16 rounded-full border-4 border-white shadow-md flex items-center justify-center font-bold text-lg" style={{background: m.score >= 0.8 ? "#16A34A" : m.score >= 0.5 ? "#F59E0B" : "#6B7280", color:"white"}}>
                    {Math.round(m.score * 100)}%
                  </div>
                  <span className="text-xs font-semibold mt-2 text-gray-500 uppercase">{m.status}</span>
                </div>

                <div className="flex-1 w-full bg-white p-4 rounded border border-gray-100 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 px-2 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded-br">FOUND</div>
                  <h3 className="font-semibold text-gray-900 mb-1 pl-10 text-right">{m.found_item?.title || "Unknown"}</h3>
                  <p className="text-sm text-gray-500 mb-2 text-right">{m.found_item?.category} • {formatDate(m.found_item?.date_occurred)}</p>
                  <p className="text-xs text-gray-600 truncate text-right">{m.found_item?.location}</p>
                  <Link href={`/dashboard/items/${m.found_item_id}`} className="mt-3 text-sm text-blue-600 flex items-center gap-1 hover:underline justify-end"><ExternalLink size={14}/> View Item</Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
