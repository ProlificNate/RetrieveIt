import { supabaseAdmin } from './supabase';
import { dispatchNotification } from './notifications';

/**
 * Runs the matching algorithm for a specific item using a PostgreSQL function (RPC).
 * This offloads the fuzzy search and scoring logic to the database itself.
 */
export async function runMatchingForItem(itemId: string) {
  try {
    console.log(`\n[MatchingService] 🚀 Triggering DB-level fuzzy search for item: ${itemId}`);

    // 1. Fetch source item details (for logging/notifications)
    const { data: newItem, error: fetchError } = await supabaseAdmin
      .from('items')
      .select('title, type, user_id')
      .eq('id', itemId)
      .single();

    if (fetchError || !newItem) {
      console.error('[MatchingService] Source item not found.');
      return { success: false, error: 'Source item not found' };
    }

    // 2. Call the custom PostgreSQL function for fuzzy matching
    // Make sure you have run the SQL script provided in the instructions!
    const { data: matches, error: rpcError } = await supabaseAdmin.rpc('find_item_matches', {
      input_item_id: itemId
    });

    if (rpcError) {
      console.error('[MatchingService] DB RPC Error:', rpcError);
      return { success: false, error: rpcError.message };
    }

    let matchesCreated = 0;
    let existingMatches = 0;

    console.log(`[MatchingService] DB found ${matches?.length || 0} potential matches.`);

    if (matches && matches.length > 0) {
      for (const match of matches) {
        const { target_id, similarity_score } = match;

        // Fetch target title for the notification
        const { data: targetItem } = await supabaseAdmin
          .from('items')
          .select('title, user_id')
          .eq('id', target_id)
          .single();

        if (!targetItem) continue;

        const lostId = newItem.type === 'lost' ? itemId : target_id;
        const foundId = newItem.type === 'found' ? itemId : target_id;

        try {
          // Attempt to insert the match record
          const { error: matchError } = await supabaseAdmin.from('matches').insert({
            lost_item_id: lostId,
            found_item_id: foundId,
            score: similarity_score,
            status: 'pending'
          });

          if (matchError) {
            if (matchError.code === '23505') {
              existingMatches++;
              continue;
            }
            throw matchError;
          }

          matchesCreated++;
          console.log(`   ✅ Match Confirmed: vs "${targetItem.title}" (Score: ${similarity_score.toFixed(2)})`);

          // Notify both parties
          await dispatchNotification({
            userId: newItem.user_id,
            type: 'match_found',
            title: 'Potential Match Found!',
            body: `Our database found a potential match: "${targetItem.title}".`,
            itemId: target_id,
            itemTitle: targetItem.title
          });

          await dispatchNotification({
            userId: targetItem.user_id,
            type: 'match_found',
            title: 'Potential Match Found!',
            body: `Our database found a potential match: "${newItem.title}".`,
            itemId: itemId,
            itemTitle: newItem.title
          });
        } catch (err) {
          console.error('[MatchingService] Match processing error:', err);
        }
      }
    }

    return { success: true, matchesFound: matchesCreated, existingMatches };
  } catch (error: any) {
    console.error('[MatchingService] Unexpected error:', error);
    return { success: false, error: error.message };
  }
}
