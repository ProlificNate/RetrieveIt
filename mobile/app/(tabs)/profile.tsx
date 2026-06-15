import React, { useEffect, useState, useMemo } from 'react';
import { useUserStore } from '../../store/useStore';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, ActivityIndicator, FlatList, Alert } from 'react-native';
import { useAuth, useUser } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { Colors, Typography, Layout, SharedStyles } from '../../constants/theme';
import { createClerkSupabaseClient } from '../../lib/supabase';
import { ItemCard, Item } from '../../components/ItemCard';

export default function ProfileScreen() {
  const { user } = useUser();
  const { signOut, getToken, userId } = useAuth();
  const router = useRouter();

  const [myReports, setMyReports] = useState<Item[]>([]);
  const [myClaims, setMyClaims] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const token = await getToken({ template: 'supabase' });
      const supabase = createClerkSupabaseClient(token);

      // Fetch my reports
      const { data: reports, error: reportsError } = await supabase
        .from('items')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (reportsError) console.error('Error fetching reports:', reportsError);
      else setMyReports(reports as Item[]);

      // Fetch my claims
      const { data: claims, error: claimsError } = await supabase
        .from('claims')
        .select('*, items(*)')
        .eq('claimant_id', userId)
        .order('created_at', { ascending: false });

      if (claimsError) console.error('Error fetching claims:', claimsError);
      else setMyClaims(claims);

    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const { refreshTimestamp } = useUserStore();

  useEffect(() => {
    fetchData();
  }, [userId, refreshTimestamp]);

  const handleDeleteReport = async (itemId: string) => {
    Alert.alert(
      'Delete Report?',
      'Are you sure you want to permanently delete this report? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: async () => {
            try {
              const token = await getToken({ template: 'supabase' });
              const supabase = createClerkSupabaseClient(token);
              
              const { error } = await supabase.from('items').delete().eq('id', itemId);
              
              if (error) throw error;
              
              // Refresh local state
              setMyReports(prev => prev.filter(item => item.id !== itemId));
              Alert.alert('Deleted', 'Your report has been removed.');
            } catch (err: any) {
              console.error('Delete error:', err);
              Alert.alert('Error', 'Failed to delete report. Please try again.');
            }
          }
        }
      ]
    );
  };

  const handleSignOut = async () => {
    await signOut();
    router.replace('/sign-in');
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Profile Header */}
      <View style={styles.header}>
        {user?.imageUrl ? (
          <Image source={{ uri: user.imageUrl }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.placeholderAvatar]}>
            <Text style={styles.avatarLabel}>{user?.firstName?.[0] || 'U'}</Text>
          </View>
        )}
        <View style={styles.headerInfo}>
          <Text style={Typography.heading1}>{user?.fullName || user?.username || 'User'}</Text>
          <Text style={Typography.bodyMuted}>{user?.primaryEmailAddress?.emailAddress}</Text>
        </View>
      </View>

      {/* Stats Summary */}
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{myReports.length}</Text>
          <Text style={styles.statLabel}>Reports</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{myClaims.length}</Text>
          <Text style={styles.statLabel}>Claims</Text>
        </View>
      </View>

      {/* My Claims Section */}
      <View style={styles.section}>
        <Text style={Typography.heading2}>My Active Claims</Text>
        {myClaims.length === 0 ? (
          <Text style={[Typography.bodyMuted, styles.emptyText]}>You haven't made any claims yet.</Text>
        ) : (
          myClaims.map((claim) => (
            <TouchableOpacity 
              key={claim.id} 
              style={SharedStyles.card}
              onPress={() => router.push(`/item/${claim.item_id}`)}
            >
              <View style={styles.claimHeader}>
                <Text style={Typography.heading2} numberOfLines={1}>{claim.items?.title}</Text>
                <View style={[
                  styles.statusBadge, 
                  claim.status === 'approved' ? styles.statusApproved : 
                  claim.status === 'rejected' ? styles.statusRejected : 
                  styles.statusPending
                ]}>
                  <Text style={styles.statusText}>{claim.status.toUpperCase()}</Text>
                </View>
              </View>
              <Text style={Typography.bodyMuted}>Submitted on {new Date(claim.created_at).toLocaleDateString()}</Text>
            </TouchableOpacity>
          ))
        )}
      </View>

      {/* My Reports Section */}
      <View style={styles.section}>
        <Text style={Typography.heading2}>My Reported Items</Text>
        {myReports.length === 0 ? (
          <Text style={[Typography.bodyMuted, styles.emptyText]}>You haven't reported any items yet.</Text>
        ) : (
          myReports.map((item) => (
            <ItemCard key={item.id} item={item} onDelete={handleDeleteReport} />
          ))
        )}
      </View>

      <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
        <Text style={styles.signOutText}>Sign Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  content: {
    padding: Layout.padding,
    paddingBottom: Layout.padding * 4,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.surface,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    ...SharedStyles.card,
    backgroundColor: Colors.background,
    marginBottom: Layout.padding * 1.5,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: Layout.padding,
  },
  placeholderAvatar: {
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarLabel: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerInfo: {
    flex: 1,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Layout.padding,
    marginBottom: Layout.padding,
  },
  statBox: {
    flex: 1,
    ...SharedStyles.card,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 0,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  statLabel: {
    ...Typography.bodyMuted,
    fontSize: 12,
    marginTop: 4,
  },
  section: {
    marginTop: Layout.padding,
    gap: Layout.gap,
  },
  emptyText: {
    marginTop: Layout.gap,
    fontStyle: 'italic',
  },
  claimHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusPending: {
    backgroundColor: '#FEF3C7',
  },
  statusApproved: {
    backgroundColor: '#D1FAE5',
  },
  statusRejected: {
    backgroundColor: '#FEE2E2',
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#374151',
  },
  signOutButton: {
    marginTop: Layout.padding * 2,
    padding: Layout.padding,
    borderRadius: Layout.borderRadius,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  signOutText: {
    color: Colors.error,
    fontWeight: '600',
  },
});
