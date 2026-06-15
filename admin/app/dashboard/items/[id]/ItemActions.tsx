"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ItemActions({ itemId, currentStatus }: { itemId: string; currentStatus: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [successMsg, setSuccessMsg] = useState("");

  const handle = async (action: "approve" | "reject") => {
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");
    try {
      const res = await fetch(`/api/items/${itemId}/${action}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ note: "" }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        setErrorMsg(data.error || `Failed to ${action} item`);
      } else {
        router.refresh();
      }
    } catch (e: any) {
      setErrorMsg(e.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleMatch = async () => {
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");
    try {
      const res = await fetch(`/api/items/${itemId}/match`, {
        method: "POST",
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        setErrorMsg(data.error || "Failed to run matching");
      } else {
        setSuccessMsg(data.message || "Matching algorithm completed.");
      }
    } catch (e: any) {
      setErrorMsg(e.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-4 border-t border-gray-200 mt-6 space-y-3">
      <p className="text-sm font-semibold text-gray-900">Actions</p>
      {errorMsg && <p className="text-sm text-red-600 font-medium">{errorMsg}</p>}
      {successMsg && <p className="text-sm text-green-600 font-medium">{successMsg}</p>}
      <div className="flex flex-wrap gap-3">
        {(currentStatus === 'pending' || currentStatus === 'pending_review') && (
          <>
            <button
              onClick={() => handle("approve")}
              disabled={loading}
              className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-green-600 hover:bg-green-700 disabled:opacity-50 transition-colors"
            >
              Approve item
            </button>
            <button
              onClick={() => handle("reject")}
              disabled={loading}
              className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-red-600 hover:bg-red-700 disabled:opacity-50 transition-colors"
            >
              Reject item
            </button>
          </>
        )}
        <button
          onClick={handleMatch}
          disabled={loading}
          className="px-4 py-2 rounded-lg text-sm font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 disabled:opacity-50 transition-colors flex items-center gap-2"
        >
          Run Match Algorithm
        </button>
      </div>
    </div>
  );
}
