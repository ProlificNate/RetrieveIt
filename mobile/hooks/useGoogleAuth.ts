import { useOAuth } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useCallback, useState } from 'react';

// Required: warm up the browser so the auth flow feels instant on Android
WebBrowser.maybeCompleteAuthSession();

export function useGoogleAuth() {
  const { startOAuthFlow } = useOAuth({ strategy: 'oauth_google' });
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const signInWithGoogle = useCallback(async () => {
    setLoading(true);
    try {
      const { createdSessionId, setActive } = await startOAuthFlow({
        redirectUrl: 'retrieveit://oauth-native-callback',
      });

      if (createdSessionId && setActive) {
        await setActive({ session: createdSessionId });
        router.replace('/');
      }
    } catch (err: any) {
      console.error('[GoogleAuth] OAuth error:', JSON.stringify(err, null, 2));
      // Silently ignore user-cancelled flows
      if (err?.message?.includes('cancelled') || err?.code === 'ERR_REQUEST_CANCELLED') return;
      alert(err?.errors?.[0]?.message || 'Google sign-in failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [startOAuthFlow, router]);

  return { signInWithGoogle, loading };
}
