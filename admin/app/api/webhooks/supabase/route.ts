import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { dispatchNotification } from '@/lib/notifications';
import { runMatchingForItem } from '@/lib/matching';

// This webhook handles realtime database inserts from Supabase
// You must configure this in Supabase Dashboard -> Database -> Webhooks
export async function POST(req: Request) {
  try {
    const payload = await req.json();
    console.log('[Webhook] Received Supabase Event:', payload.table, payload.type);
    
    // Safety check
    if (payload.type !== 'INSERT') {
      return NextResponse.json({ success: true, message: 'Not an insert event' });
    }

    // 1. Handle New Item (Run Match Algorithm)
    if (payload.table === 'items') {
      const newItem = payload.record;
      await runMatchingForItem(newItem.id);
    }

    // 2. Handle New Claim (Notify Admin)
    if (payload.table === 'claims') {
      const claim = payload.record;
      // Fetch item title
      const { data: item } = await supabaseAdmin.from('items').select('title').eq('id', claim.item_id).single();
      
      // Notify the claimant that we received it
      await dispatchNotification({
        userId: claim.claimant_id,
        type: 'claim_received',
        title: 'Claim Received',
        body: `We have received your claim for "${item?.title}". The admin team will review it shortly.`,
        itemId: claim.item_id,
        itemTitle: item?.title || 'the item',
      });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
