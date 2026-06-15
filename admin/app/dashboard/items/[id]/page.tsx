import { formatDate } from "@/lib/utils";
import Link from "next/link";
import { ArrowLeft, MapPin, Calendar, Tag, User } from "lucide-react";
import ItemActions from "./ItemActions";
import { supabaseAdmin } from "@/lib/supabase";

async function getItem(id: string) {
  const { data } = await supabaseAdmin.from("items").select("*,users(full_name,email,avatar_url)").eq("id",id).single();
  return data;
}

export default async function ItemDetailPage({ params }: { params: Promise<{id:string}> }) {
  const { id } = await params;
  const item = await getItem(id);
  if (!item) return <div className="p-6 text-center text-gray-500">Item not found</div>;
  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center gap-3">
        <Link href="/dashboard/items" className="p-2 rounded-lg hover:bg-gray-100">
          <ArrowLeft size={20} className="text-gray-500" />
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Item Detail</h1>
      </div>
      <div className="rounded-xl shadow-sm border border-gray-200 overflow-hidden bg-white">
        {item.image_url ? <img src={item.image_url} alt={item.title} className="w-full h-64 object-cover" /> : <div className="w-full h-48 flex items-center justify-center bg-gray-100"><p className="text-gray-400">No image provided</p></div>}
        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-xl font-bold text-gray-900">{item.title}</h2>
            <div className="flex gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{background:item.type==='lost'?'#FEF3C7':'#DBEAFE',color:item.type==='lost'?'#D97706':'#1D4ED8'}}>{item.type.toUpperCase()}</span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700">{item.status.replace('_',' ')}</span>
            </div>
          </div>
          {item.description && <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>}
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2"><Tag size={15}/>{item.category}</div>
            <div className="flex items-center gap-2"><MapPin size={15}/>{item.location}</div>
            <div className="flex items-center gap-2"><Calendar size={15}/>{formatDate(item.date_occurred)}</div>
            <div className="flex items-center gap-2"><User size={15}/>{item.users?.full_name ?? 'Unknown'}</div>
          </div>
          <ItemActions itemId={item.id} currentStatus={item.status} />
        </div>
      </div>
    </div>
  );
}