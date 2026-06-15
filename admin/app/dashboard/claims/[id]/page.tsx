import { formatDate } from "@/lib/utils";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ClaimActions from "./ClaimActions";
import { supabaseAdmin } from "@/lib/supabase";

export default async function ClaimDetailPage({ params }: { params: Promise<{id:string}> }) {
  const { id } = await params;
  const { data: claim } = await supabaseAdmin.from("claims").select("*,items(title,type,location,image_url,date_occurred),users(full_name,email,avatar_url)").eq("id",id).single();
  if (!claim) return <div className="p-6 text-center text-gray-500">Claim not found</div>;
  const sc:Record<string,string> = {pending:"#D97706",approved:"#16A34A",rejected:"#DC2626"};
  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/dashboard/claims" className="p-2 rounded-lg hover:bg-gray-100"><ArrowLeft size={20} className="text-gray-500"/></Link>
        <h1 className="text-2xl font-bold text-gray-900">Claim Detail</h1>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-gray-900">Item: {claim.items?.title}</h2>
          <span className="px-3 py-1 rounded-full text-xs font-semibold text-white" style={{background:sc[claim.status]||"#6B7280"}}>{claim.status}</span>
        </div>
        <div className="text-sm text-gray-600 space-y-1">
          <p><span className="font-medium text-gray-700">Claimant:</span> {claim.users?.full_name} ({claim.users?.email})</p>
          <p><span className="font-medium text-gray-700">Submitted:</span> {formatDate(claim.created_at)}</p>
          <p><span className="font-medium text-gray-700">Location:</span> {claim.items?.location}</p>
        </div>
        {claim.message && <div className="bg-gray-50 rounded-lg p-4"><p className="text-sm font-medium text-gray-700 mb-1">Claimant Message</p><p className="text-sm text-gray-600">{claim.message}</p></div>}
        {claim.proof_image_url && (
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm font-medium text-gray-700 mb-2">Proof Image</p>
            <img src={claim.proof_image_url} alt="Claim proof" className="w-full max-w-sm rounded-lg object-contain shadow-sm border border-gray-200" />
          </div>
        )}
        {claim.admin_note && <div className="bg-blue-50 rounded-lg p-4"><p className="text-sm font-medium text-blue-700 mb-1">Admin Note</p><p className="text-sm text-blue-600">{claim.admin_note}</p></div>}
        {claim.status === "pending" && <ClaimActions claimId={claim.id} itemId={claim.item_id} claimantId={claim.claimant_id} />}
      </div>
    </div>
  );
}