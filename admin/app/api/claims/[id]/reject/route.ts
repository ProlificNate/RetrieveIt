import { NextResponse } from 'next/server';
import { supabaseAdmin } from "@/lib/supabase";
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  let body: any = {};
  try { body = await req.json(); } catch {}
  const { note = '', claimantId } = body;

  try {
    const supabase = supabaseAdmin;

    // Step 1: Fetch claim
    const { data: claim, error: fetchErr } = await supabase
      .from('claims')
      .select('id, item_id, claimant_id')
      .eq('id', id)
      .single();

    if (fetchErr || !claim) {
      return NextResponse.json({ error: fetchErr?.message || 'Claim not found' }, { status: 404 });
    }

    // Step 2: Update claim status
    const { error: updateErr } = await supabase
      .from('claims')
      .update({ status: 'rejected', admin_note: note })
      .eq('id', id);

    if (updateErr) {
      return NextResponse.json({ error: updateErr.message }, { status: 500 });
    }

    // Step 3: Insert notification (best-effort)
    const notifUserId = claimantId || claim.claimant_id;
    if (notifUserId) {
      const { error: notifErr } = await supabase.from('notifications').insert({
        user_id: notifUserId,
        type: 'claim_rejected',
        title: 'Your claim was not approved',
        body: 'Your claim was reviewed and could not be verified. You may submit a new claim with additional proof.',
        item_id: claim.item_id || null,
        is_read: false,
        created_at: new Date().toISOString(),
      });
      if (notifErr) console.error(notifErr);
    }

    // Step 4: Send email (best-effort)
    if (notifUserId) {
      const { data: userRow } = await supabase
        .from('users')
        .select('email, full_name')
        .eq('id', notifUserId)
        .maybeSingle();

      if (userRow?.email) {
        let itemTitle = 'your item';
        if (claim.item_id) {
          const { data: itemRow } = await supabase.from('items').select('title').eq('id', claim.item_id).maybeSingle();
          if (itemRow?.title) itemTitle = itemRow.title;
        }

        await resend.emails.send({
          from: process.env.RESEND_FROM_EMAIL || 'noreply@retrieveit.com',
          to: userRow.email,
          subject: `Claim Rejected: ${itemTitle}`,
          html: `<p>Hello ${userRow.full_name || 'User'},</p><p>Unfortunately, your claim for <strong>${itemTitle}</strong> has been rejected.</p>${note ? `<p><strong>Reason:</strong> ${note}</p>` : ''}`,
        }).catch(console.error);
      }
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Claim reject error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}