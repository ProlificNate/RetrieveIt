"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function ClaimActions({ claimId, itemId, claimantId }: { claimId:string; itemId:string; claimantId:string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [note, setNote] = useState("");
  const [err, setErr] = useState("");
  const handle = async (action: "approve"|"reject") => {
    setLoading(true);
    setErr("");
    const res = await fetch("/api/claims/"+claimId+"/"+action, { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({note, itemId, claimantId}) });
    const data = await res.json().catch(() => null);
    if (!res.ok || data?.error) {
      setErr(data?.error || "Error occurred");
    } else {
      router.refresh();
    }
    setLoading(false);
  };
  return (
    <div className="pt-4 border-t border-gray-200 space-y-3">
      <p className="text-sm font-semibold text-gray-900">Moderation</p>
      {err && <p className="text-sm font-semibold text-red-600">{err}</p>}
      <textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="Admin note (optional)..." rows={3} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"/>
      <div className="flex gap-3">
        <button onClick={()=>handle("approve")} disabled={loading} className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-green-600 hover:bg-green-700 disabled:opacity-50 transition-colors">Approve</button>
        <button onClick={()=>handle("reject")} disabled={loading} className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-red-600 hover:bg-red-700 disabled:opacity-50 transition-colors">Reject</button>
      </div>
    </div>
  );
}