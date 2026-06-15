import React, { useState, useEffect } from 'react';
import { useUserStore } from '../../store/useStore';
import { StyleSheet, View, TextInput, FlatList, ActivityIndicator, Text } from 'react-native';
import { Colors, Typography, Layout } from '../../constants/theme';
import { ItemCard, Item } from '../../components/ItemCard';
import { createClerkSupabaseClient } from '../../lib/supabase';
import { useAuth } from '@clerk/clerk-expo';
import SearchIcon from '../../assets/icons/search.icon';
import { SymbolView } from 'expo-symbols';

export default function SearchScreen() {
  const { getToken } = useAuth();
  const [query, setQuery] = useState('');
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);
  const { refreshTimestamp } = useUserStore();

  useEffect(() => {
    if (query.trim()) {
      performSearch();
    }
  }, [refreshTimestamp]);

  const performSearch = async () => {
    if (!query.trim()) {
      setItems([]);
      return;
    }
    setLoading(true);
    try {
      const token = await getToken({ template: 'supabase' });
      const supabase = createClerkSupabaseClient(token);
      
      const { data, error } = await supabase
        .from('items')
        .select('*')
        .ilike('title', `%${query}%`)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setItems(data as Item[]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchBarContainer}>
        <SearchIcon color={Colors.textMuted} size={20} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search items..."
          placeholderTextColor={Colors.textMuted}
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={performSearch}
          returnKeyType="search"
        />
      </View>

      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ItemCard item={item} />}
          contentContainerStyle={styles.listContent}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            query ? (
              <View style={styles.emptyContainer}>
                <Text style={Typography.bodyMuted}>No items found matching "{query}"</Text>
              </View>
            ) : (
              <View style={styles.emptyContainer}>
                <SearchIcon size={48} color={Colors.textMuted} />
                <Text style={[Typography.bodyMuted, { marginTop: 16 }]}>Search for lost or found items</Text>
              </View>
            )
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    margin: Layout.padding,
    paddingHorizontal: 12,
    borderRadius: Layout.borderRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    height: 48,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: Colors.text,
  },
  listContent: {
    paddingHorizontal: Layout.padding,
    paddingBottom: Layout.padding,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    padding: Layout.padding * 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
  },
});
