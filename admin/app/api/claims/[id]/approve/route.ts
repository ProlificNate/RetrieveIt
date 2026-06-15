import { NextResponse } from 'next/server';
import { supabaseAdmin } from "@/lib/supabase";
import { Resend } from 'resend';
import ClaimApprovedEmail from '@/emails/ClaimApprovedEmail';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  let body: any = {};
  try { body = await req.json(); } catch {}
  const { note = '', itemId, claimantId } = body;

  try {
    const supabase = supabaseAdmin;

    // Step 1: Fetch the claim to get item title and claimant email
    const { data: claim, error: fetchErr } = await supabase
      .from('claims')
      .select('id, item_id, claimant_id, status')
      .eq('id', id)
      .single();

    if (fetchErr || !claim) {
      return NextResponse.json({ error: fetchErr?.message || 'Claim not found' }, { status: 404 });
    }

    // Step 2: Update claim status
    const { error: updateErr } = await supabase
      .from('claims')
      .update({ status: 'approved', admin_note: note })
      .eq('id', id);

    if (updateErr) {
      return NextResponse.json({ error: updateErr.message }, { status: 500 });
    }

    // Step 3: Mark item as resolved (best-effort, don't fail if this errors)
    const resolvedItemId = itemId || claim.item_id;
    if (resolvedItemId) {
      const { error: itemUpdateErr } = await supabase.from('items').update({ status: 'resolved' }).eq('id', resolvedItemId);
      if (itemUpdateErr) console.error(itemUpdateErr);
    }

    // Step 4: Insert notification (best-effort)
    const notifUserId = claimantId || claim.claimant_id;
    if (notifUserId) {
      const { error: notifErr } = await supabase.from('notifications').insert({
        user_id: notifUserId,
        type: 'claim_approved',
        title: 'Your claim was approved!',
        body: note ? `Collect your item at: ${note}` : 'Your claim has been approved. Please check the app for collection details.',
        item_id: resolvedItemId || null,
        is_read: false,
        created_at: new Date().toISOString(),
      });
      if (notifErr) console.error(notifErr);
    }

    // Step 5: Fetch user email for Resend (best-effort, separate query)
    if (notifUserId) {
      const { data: userRow } = await supabase
        .from('users')
        .select('email, full_name')
        .eq('id', notifUserId)
        .maybeSingle();

      if (userRow?.email) {
        try {
          let itemTitle = 'your item';
          if (resolvedItemId) {
            const { data: itemRow } = await supabase.from('items').select('title').eq('id', resolvedItemId).maybeSingle();
            if (itemRow?.title) itemTitle = itemRow.title;
          }

          await resend.emails.send({
            from: process.env.RESEND_FROM_EMAIL || 'noreply@retrieveit.com',
            to: userRow.email,
            subject: `Claim Approved: ${itemTitle}`,
            react: ClaimApprovedEmail({
              claimantName: userRow.full_name || 'User',
              itemTitle,
              note,
            }) as any,
          });
        } catch (emailErr) {
          console.error('Resend email error (non-fatal):', emailErr);
        }
      }
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Claim approve error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
