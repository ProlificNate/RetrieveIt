import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, FlatList, ActivityIndicator, TouchableOpacity, RefreshControl } from 'react-native';
import { Colors, Typography, Layout, SharedStyles } from '../constants/theme';
import { createClerkSupabaseClient } from '../lib/supabase';
import { useAuth } from '@clerk/clerk-expo';
import { Stack, useRouter } from 'expo-router';
import NotificationIcon from '../assets/icons/notification';
import ZapIcon from '../assets/icons/zap.icon';
import ChecCircleFilled from '../assets/icons/checkCircleFilled.icon';
import CancelIcon from '../assets/icons/cancel.icon';

type Notification = {
  id: string;
  type: string;
  title: string;
  body: string;
  is_read: boolean;
  item_id: string | null;
  created_at: string;
};

export default function NotificationsScreen() {
  const { getToken, userId } = useAuth();
  const router = useRouter();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchNotifications = async () => {
    try {
      const token = await getToken({ template: 'supabase' });
      const supabase = createClerkSupabaseClient(token);
      
      const { data, error } = await supabase
        .from('notifications')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching notifications:', error);
      } else {
        setNotifications(data as Notification[]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [userId]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchNotifications();
  };

  const getIconComponent = (type: string, color: string) => {
    switch (type) {
      case 'match_found': return <ZapIcon size={24} color={color} />;
      case 'claim_approved':
      case 'item_approved': return <ChecCircleFilled size={24} color={color} />;
      case 'claim_rejected':
      case 'item_rejected': return <CancelIcon size={24} color={color} />;
      case 'claim_received':
      default: return <NotificationIcon size={24} color={color} />;
    }
  };

  const getIconColorForType = (type: string) => {
    switch (type) {
      case 'match_found': return Colors.secondary;
      case 'claim_approved':
      case 'item_approved': return Colors.success;
      case 'claim_rejected':
      case 'item_rejected': return Colors.warning;
      default: return Colors.primary;
    }
  };

  const handlePress = async (item: Notification) => {
    if (!item.is_read) {
      try {
        const token = await getToken({ template: 'supabase' });
        const supabase = createClerkSupabaseClient(token);
        
        await supabase.from('notifications').update({ is_read: true }).eq('id', item.id);
        setNotifications(prev => prev.map(n => n.id === item.id ? { ...n, is_read: true } : n));
      } catch (err) {
        console.error(err);
      }
    }
    
    // Jump to exactly the sync'ed item screen
    if (item.item_id) {
       router.push(`/item/${item.item_id}` as any);
    }
  };

  if (loading && !refreshing) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Notifications', headerBackTitle: 'Back' }} />
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <NotificationIcon size={48} color={Colors.textMuted} />
            <Text style={[Typography.bodyMuted, { marginTop: 16 }]}>You have no notifications yet.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={[styles.notificationCard, !item.is_read && styles.notificationUnread]}
            onPress={() => handlePress(item)}
            activeOpacity={0.7}
          >
            <View style={styles.iconContainer}>
              {getIconComponent(item.type, getIconColorForType(item.type))}
            </View>
            <View style={styles.contentContainer}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.body}>{item.body}</Text>
              <Text style={styles.time}>{new Date(item.created_at).toLocaleString()}</Text>
            </View>
            {!item.is_read && <View style={styles.unreadDot} />}
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    padding: Layout.padding,
  },
  emptyContainer: {
    padding: Layout.padding * 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationCard: {
    flexDirection: 'row',
    padding: Layout.padding,
    backgroundColor: Colors.surface,
    borderRadius: Layout.borderRadius,
    marginBottom: Layout.gap,
    alignItems: 'flex-start',
  },
  notificationUnread: {
    backgroundColor: '#F0F9FF', // slight blue tint
    borderColor: '#BAE6FD',
    borderWidth: 1,
  },
  iconContainer: {
    marginRight: Layout.padding,
    marginTop: 2,
  },
  contentContainer: {
    flex: 1,
  },
  title: {
    ...Typography.body,
    fontWeight: 'bold',
  },
  body: {
    ...Typography.bodyMuted,
    marginTop: 4,
    color: Colors.text,
  },
  time: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 8,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.secondary,
    marginLeft: 8,
    marginTop: 6,
  }
});
