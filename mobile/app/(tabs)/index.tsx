import React, { useEffect, useState, useMemo } from 'react';
import { useUserStore } from '../../store/useStore';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  TextInput,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { Colors, Typography, Layout } from '../../constants/theme';
import { ItemCard, Item } from '../../components/ItemCard';
import { HeroCarousel } from '../../components/HeroCarousel';
import { createClerkSupabaseClient } from '../../lib/supabase';
import { useAuth } from '@clerk/clerk-expo';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

// Available categories
const CATEGORIES = [
  'All',
  'Electronics',
  'Keys',
  'Clothing',
  'Bags',
  'Documents',
  'Jewelry',
  'Accessories',
  'Sports',
  'Books',
  'Other',
];

type FilterType = 'All' | 'Lost' | 'Found';

export default function FeedScreen() {
  const { getToken } = useAuth();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { refreshTimestamp } = useUserStore();

  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // New UI States
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');

  const fetchItems = async () => {
    try {
      setRefreshing(true); // Show loader even if not from pull-to-refresh
      const token = await getToken({ template: 'supabase' });
      const supabase = createClerkSupabaseClient(token);
      
      const { data, error } = await supabase
        .from('items')
        .select('*')
        .neq('status', 'resolved')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching items:', error);
      } else {
        setItems(data as Item[]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [refreshTimestamp]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchItems();
  };

  // Local filtering logic for the UI upgrade
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesFilter = activeFilter === 'All' || item.type?.toLowerCase() === activeFilter.toLowerCase();
      
      return matchesCategory && matchesFilter;
    });
  }, [items, activeCategory, activeFilter]);

  // Featured items for the hero carousel — top 5 most recent active items
  const featuredItems = useMemo(() => {
    return items
      .filter((item) => item.status === 'active' || item.is_approved)
      .slice(0, 5);
  }, [items]);


  // ---- RENDER COMPONENTS ----

  const renderHeader = () => (
    <View>
      {/* Hero Carousel */}
      {featuredItems.length > 0 && (
        <View style={styles.carouselWrapper}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Items</Text>
            <View style={styles.sectionBadge}>
              <Text style={styles.sectionBadgeText}>{featuredItems.length} items</Text>
            </View>
          </View>
          <HeroCarousel items={featuredItems} />
        </View>
      )}

      <View style={styles.headerBlock}>
        {/* Filter Tabs (All / Lost / Found) */}
        <View style={styles.filterTabsContainer}>
          {(['All', 'Lost', 'Found'] as FilterType[]).map((filter) => {
            const isActive = activeFilter === filter;
            let activeBgStyle = {};
            if (isActive) {
              if (filter === 'Lost') activeBgStyle = { backgroundColor: Colors.warning };
              else if (filter === 'Found') activeBgStyle = { backgroundColor: Colors.success };
              else activeBgStyle = { backgroundColor: Colors.text };
            }

            return (
              <TouchableOpacity
                key={filter}
                style={[
                  styles.filterTab,
                  isActive ? [styles.filterTabActive, activeBgStyle] : null,
                ]}
                onPress={() => setActiveFilter(filter)}
              >
                <Text style={[styles.filterTabText, isActive && styles.filterTabTextActive]}>
                  {filter}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Horizontal Category Scroll */}
        <FlatList
          horizontal
          data={CATEGORIES}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.categoryScrollContent}
          style={styles.categoryList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.categoryChip,
                activeCategory === item && styles.categoryChipActive,
              ]}
              onPress={() => setActiveCategory(item)}
            >
              <Text
                style={[
                  styles.categoryChipText,
                  activeCategory === item && styles.categoryChipTextActive,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyIconCircle}>
        <Ionicons name="telescope-outline" size={48} color={Colors.textMuted} />
      </View>
      <Text style={styles.emptyTitle}>Nothing found</Text>
      <Text style={styles.emptySubtitle}>
        {activeCategory !== 'All' || activeFilter !== 'All' 
          ? "We couldn't find any items matching your filters." 
          : "No items have been reported yet."}
      </Text>
      <TouchableOpacity style={styles.emptyButton} onPress={() => router.push('/report')}>
        <Text style={styles.emptyButtonText}>Report an Item</Text>
      </TouchableOpacity>
    </View>
  );

  // Main Render
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>

      {loading && !refreshing ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      ) : (
        <FlatList
          data={filteredItems}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.itemCardWrapper}>
              <ItemCard item={item} />
            </View>
          )}
          contentContainerStyle={styles.listContent}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} />}
          ListHeaderComponent={renderHeader}
          ListEmptyComponent={renderEmptyState}
          showsVerticalScrollIndicator={false}
        />
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA', // Cleaner minimal background
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
  },
  listContent: {
    paddingBottom: 100, // Space for Bottom Nav and FAB
  },
  // Hero Carousel section
  carouselWrapper: {
    paddingTop: 16,
    paddingBottom: 4,
    backgroundColor: '#FAFAFA',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    letterSpacing: -0.3,
  },
  sectionBadge: {
    backgroundColor: '#E0E7FF',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  sectionBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.secondary,
  },
  headerBlock: {
    paddingTop: 8,
    paddingBottom: 16,
    backgroundColor: '#FAFAFA',
  },
  // Filter Tabs
  filterTabsContainer: {
    flexDirection: 'row',
    marginHorizontal: Layout.padding,
    backgroundColor: '#EEEEEE',
    borderRadius: Layout.borderRadius,
    padding: 4,
    marginBottom: 16,
  },
  filterTab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: Layout.borderRadius - 4,
  },
  filterTabActive: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  filterTabText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textMuted,
  },
  filterTabTextActive: {
    color: '#FFFFFF',
  },
  // Category Scroll
  categoryList: {
    marginBottom: 8,
  },
  categoryScrollContent: {
    paddingHorizontal: Layout.padding,
    gap: 10,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  categoryChipActive: {
    backgroundColor: '#E0E7FF', // Soft subtle active tie-in
    borderColor: '#C7D2FE',
  },
  categoryChipText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.text,
  },
  categoryChipTextActive: {
    color: Colors.secondary,
    fontWeight: '700',
  },
  // Item Card Wrapper Polish
  itemCardWrapper: {
    paddingHorizontal: Layout.padding,
    marginBottom: 16,
  },
  // Empty State Upgrade
  emptyContainer: {
    padding: Layout.padding * 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
  },
  emptyIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  emptyTitle: {
    ...Typography.heading2,
    marginBottom: 8,
    color: Colors.text,
  },
  emptySubtitle: {
    ...Typography.bodyMuted,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },
  emptyButton: {
    backgroundColor: Colors.secondary,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 24,
    shadowColor: Colors.secondary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  emptyButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
});
