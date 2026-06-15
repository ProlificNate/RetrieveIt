import { useEffect, useRef } from 'react';
import { useAuth, useUser } from '@clerk/clerk-expo';
import { createClerkSupabaseClient } from '../lib/supabase';

/**
 * useUserSync — Upserts the signed-in Clerk user into the Supabase `users` table.
 *
 * This is CRITICAL: the `items` and `claims` tables have foreign keys to
 * `users(id)`. If the user row doesn't exist in Supabase, every insert will
 * fail with a FK violation error.
 *
 * This hook runs once after sign-in and keeps the local user profile in sync
 * (name, email, avatar).
 */
export function useUserSync() {
  const { getToken, userId, isSignedIn } = useAuth();
  const { user } = useUser();
  // Prevent running the upsert multiple times per session
  const hasSynced = useRef(false);

  useEffect(() => {
    if (!isSignedIn || !userId || !user || hasSynced.current) return;

    const syncUser = async () => {
      try {
        const token = await getToken({ template: 'supabase' });
        
        if (!token) {
          console.error('[UserSync] ❌ Token is null. Have you created the "supabase" JWT template in the Clerk Dashboard?');
          return;
        }

        const supabase = createClerkSupabaseClient(token);

        const email = user.primaryEmailAddress?.emailAddress;
        if (!email) {
          console.warn('[UserSync] No primary email found on Clerk user — skipping sync.');
          return;
        }

        const userPayload = {
          id: userId,                          // Clerk user ID (TEXT, matches users.id)
          email,
          full_name: user.fullName || user.username || email.split('@')[0],
          avatar_url: user.imageUrl ?? null,
          role: 'user',                        // default role
        };

        console.log('[UserSync] Upserting user:', userId);

        const { error } = await supabase
          .from('users')
          .upsert(userPayload, {
            onConflict: 'id',                  // if user already exists, update their profile
            ignoreDuplicates: false,
          });

        if (error) {
          console.error('[UserSync] Upsert error:', error);
        } else {
          console.log('[UserSync] User synced successfully.');
          hasSynced.current = true;
        }
      } catch (e) {
        console.error('[UserSync] Unexpected error:', e);
      }
    };

    syncUser();
  }, [isSignedIn, userId, user]);
}
