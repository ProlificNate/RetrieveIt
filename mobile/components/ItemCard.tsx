import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Typography, Layout } from '../constants/theme';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export type Item = {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  /** Whether this is a lost item or a found item */
  type: 'lost' | 'found';
  /** Lifecycle status — NOT the same as type */
  status: 'pending_review' | 'active' | 'resolved' | 'rejected';
  category: string;
  location: string;
  date_occurred: string;
  image_url: string | null;
  is_approved: boolean;
  created_at: string;
  updated_at: string;
};

interface ItemCardProps {
  item: Item;
  onDelete?: (id: string) => void;
}

export function ItemCard({ item, onDelete }: ItemCardProps) {
  const isFound = item.type === 'found';
  
  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (seconds < 60) return 'Just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} min ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} h ago`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days} d ago`;
    return date.toLocaleDateString();
  };

  return (
    <View style={styles.cardContainer}>
      <Link href={`/item/${item.id}`} asChild>
        <TouchableOpacity style={styles.cardTouchable} activeOpacity={0.8}>
          {item.image_url ? (
            <Image source={{ uri: item.image_url }} style={styles.image} />
          ) : (
            <View style={styles.placeholderImage}>
              <Ionicons name="image-outline" size={32} color="#A1A1AA" />
            </View>
          )}

          <View style={styles.contentContainer}>
            {/* Top Line: Title & Badge */}
            <View style={styles.rowBetween}>
              <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
              <View style={[styles.badge, isFound ? styles.badgeFound : styles.badgeLost]}>
                <Text style={[styles.badgeText, isFound ? styles.badgeTextFound : styles.badgeTextLost]}>
                  {isFound ? 'Found' : 'Lost'}
                </Text>
              </View>
            </View>

            {/* Middle Line: Location */}
            <View style={styles.infoRow}>
              <Ionicons name="location" size={14} color="#9CA3AF" style={styles.icon} />
              <Text style={styles.locationText} numberOfLines={1}>{item.location}</Text>
            </View>

            {/* Bottom Line: Generic indicator & Time */}
            <View style={[styles.rowBetween, styles.footerPush]}>
              <View style={styles.infoRowBase}>
                <Ionicons name="location" size={14} color="#9CA3AF" style={styles.icon} />
                <Text style={styles.statusText}>{isFound ? 'Found' : 'Lost'}</Text>
              </View>
              <Text style={styles.timeText}>{getTimeAgo(item.created_at)}</Text>
            </View>
          </View>
        </TouchableOpacity>
      </Link>

      {onDelete && (
        <TouchableOpacity 
          style={styles.deleteButton} 
          onPress={() => onDelete(item.id)}
          activeOpacity={0.7}
        >
          <Ionicons name="trash-outline" size={20} color={Colors.error} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    marginBottom: Layout.gap,
    position: 'relative',
  },
  cardTouchable: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F3F4F6', // very subtle boundary
  },
  deleteButton: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#FFFFFF',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#FEE2E2',
    zIndex: 10,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 14,
    backgroundColor: '#F3F4F6',
  },
  placeholderImage: {
    width: 90,
    height: 90,
    borderRadius: 14,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentContainer: {
    flex: 1,
    marginLeft: 14,
    paddingVertical: 4,
    justifyContent: 'flex-start',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    ...Typography.heading2,
    fontSize: 16,
    flex: 1,
    marginRight: 8,
    color: '#0F172A',
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeLost: {
    backgroundColor: '#FFEDD5', // pastel orange tailwind orange-100
  },
  badgeFound: {
    backgroundColor: '#72C48D', // pastel green tailwind inspired
  },
  badgeText: {
    fontWeight: '700',
    fontSize: 12,
  },
  badgeTextLost: {
    color: '#EA580C', // tailwind orange-600
  },
  badgeTextFound: {
    color: '#FFFFFF',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  infoRowBase: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: 6,
  },
  locationText: {
    ...Typography.bodyMuted,
    fontSize: 13,
    flex: 1,
    color: '#6B7280',
  },
  footerPush: {
    marginTop: 'auto',
  },
  statusText: {
    ...Typography.bodyMuted,
    fontSize: 13,
    color: '#6B7280',
  },
  timeText: {
    ...Typography.bodyMuted,
    fontSize: 12,
    color: '#475569',
  },
});
