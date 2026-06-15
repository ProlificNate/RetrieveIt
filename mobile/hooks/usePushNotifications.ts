import { useState, useEffect, useRef } from 'react';
import { Platform } from 'react-native';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';
import { useAuth } from '@clerk/clerk-expo';
import { createClerkSupabaseClient } from '../lib/supabase';

export interface PushNotificationState {
  expoPushToken?: Notifications.ExpoPushToken;
  notification?: Notifications.Notification;
}

export const usePushNotifications = (): PushNotificationState => {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldPlaySound: true,
      shouldShowAlert: true,
      shouldSetBadge: true,
    }),
  });

  const [expoPushToken, setExpoPushToken] = useState<Notifications.ExpoPushToken | undefined>();
  const [notification, setNotification] = useState<Notifications.Notification | undefined>();

  const notificationListener = useRef<Notifications.EventSubscription>();
  const responseListener = useRef<Notifications.EventSubscription>();

  const { getToken, userId } = useAuth();

  useEffect(() => {
    async function registerAndSync() {
      if (!userId) return; // Wait until logged in

      try {
        const token = await registerForPushNotificationsAsync();
        if (token) {
          setExpoPushToken(token);
          
          // Save the token to Supabase for the current user
          const supabaseToken = await getToken({ template: 'supabase' });
          const supabase = createClerkSupabaseClient(supabaseToken);
          
          await supabase
            .from('users')
            .update({ push_token: token.data })
            .eq('id', userId);
        }
      } catch (err) {
        console.error('[PushNotifications] Failed to register or sync token:', err);
      }
    }

    registerAndSync();

    notificationListener.current = Notifications.addNotificationReceivedListener((notification) => {
      setNotification(notification);
    });

    responseListener.current = Notifications.addNotificationResponseReceivedListener((response) => {
      // Handle deep linking when the user taps the notification
      const url = response.notification.request.content.data?.url;
      if (url) {
        // We'll let the layout handle this routing if needed
        console.log('[PushNotifications] Tapped notification with URL:', url);
      }
    });

    return () => {
      if (notificationListener.current) {
        notificationListener.current.remove();
      }
      if (responseListener.current) {
        responseListener.current.remove();
      }
    };
  }, [userId]);

  return { expoPushToken, notification };
};

async function registerForPushNotificationsAsync() {
  let token;

  if (Platform.OS === 'android') {
    Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      console.warn('Failed to get push token for push notification!');
      return;
    }
    
    // Use EAS project ID from app.json
    const projectId =
      Constants?.expoConfig?.extra?.eas?.projectId ?? Constants?.easConfig?.projectId;
      
    if (!projectId) {
      console.warn('Project ID not found in app.json extra.eas.projectId');
    }

    token = await Notifications.getExpoPushTokenAsync({
      projectId,
    });
    console.log('[PushNotifications] Token generated:', token.data);
  } else {
    console.log('Must use physical device for Push Notifications (Expo Go on emulator works but actual APNs/FCM requires physical device)');
  }

  return token;
}
