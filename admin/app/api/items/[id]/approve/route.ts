import { NextResponse } from 'next/server';
import { supabaseAdmin } from "@/lib/supabase";
import { dispatchNotification } from '@/lib/notifications';

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const supabase = supabaseAdmin;
    const { data: item } = await supabase.from('items').update({ status: 'active', is_approved: true }).eq('id', id).select().single();
    if (item) {
      await dispatchNotification({
        userId: item.user_id,
        type: 'item_approved',
        title: 'Item Approved',
        body: `Your item "${item.title}" report has been approved.`,
        itemId: id,
        itemTitle: item.title,
      });
    }
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}