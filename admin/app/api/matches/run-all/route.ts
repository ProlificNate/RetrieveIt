import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { supabaseAdmin } from '@/lib/supabase';
import { runMatchingForItem } from '@/lib/matching';

/**
 * POST /api/matches/run-all
 * Loops through all active approved items and runs the matching algorithm on each.
 * Used by the admin dashboard when the Supabase webhook hasn't been configured.
 */
export async function POST() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data: items, error } = await supabaseAdmin
      .from('items')
      .select('id')
      .eq('is_approved', true)
      .in('status', ['active', 'pending_review']);

    if (error) throw error;

    let totalNewMatches = 0;
    let totalExisting = 0;
    const itemsProcessed = items?.length ?? 0;

    for (const item of (items ?? [])) {
      const result = await runMatchingForItem(item.id);
      if (result.success) {
        totalNewMatches += result.matchesFound ?? 0;
        totalExisting   += result.existingMatches ?? 0;
      }
    }

    return NextResponse.json({
      success: true,
      itemsProcessed,
      totalNewMatches,
      totalExisting,
      message: `Processed ${itemsProcessed} items. Found ${totalNewMatches} new matches (${totalExisting} already existed).`,
    });
  } catch (err: any) {
    console.error('[RunAllMatching] Error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
