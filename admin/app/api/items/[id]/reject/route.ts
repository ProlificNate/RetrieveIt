import { NextResponse } from 'next/server';
import { supabaseAdmin } from "@/lib/supabase";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { note } = await req.json();
  try {
    const supabase = supabaseAdmin;
    const { data: item } = await supabase.from('items').update({ status: 'rejected', is_approved: false }).eq('id', id).select().single();
    if (item) {
      await supabase.from('notifications').insert({ user_id: item.user_id, type: 'item_rejected', title: 'Item Rejected', body: note || `Your item "${item.title}" report was rejected.`, item_id: id });
    }
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}