import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const createClerkSupabaseClient = (clerkToken: string | null) => {
  return createClient(supabaseUrl, supabaseAnonKey, {
    global: {
      fetch: async (url, options = {}) => {
        const headers = new Headers(options.headers);
        
        headers.set('apikey', supabaseAnonKey);
        
        if (clerkToken) {
          headers.set('Authorization', `Bearer ${clerkToken}`);
        }
        
        // Convert to plain object to ensure React Native fetch doesn't drop it
        const plainHeaders: Record<string, string> = {};
        headers.forEach((value, key) => {
          plainHeaders[key] = value;
        });

        return fetch(url, {
          ...options,
          headers: plainHeaders,
        });
      },
    },
  });
};
