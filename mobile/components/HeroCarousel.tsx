import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ViewToken,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Item } from './ItemCard';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - 32; // 16px margin each side
const CARD_HEIGHT = 220;
const AUTO_SCROLL_INTERVAL = 3500; // ms

interface HeroCarouselProps {
  items: Item[];
}

// ------ Single Hero Slide ------
function HeroSlide({ item }: { item: Item }) {
  const router = useRouter();
  const isFound = item.type === 'found';

  const handlePress = () => {
    router.push(`/item/${item.id}`);
  };

  return (
    <TouchableOpacity
      style={styles.slide}
      onPress={handlePress}
      activeOpacity={0.92}
    >
      {item.image_url ? (
        <Image
          source={{ uri: item.image_url }}
          style={styles.slideImage}
          resizeMode="cover"
        />
      ) : (
        <View style={styles.placeholderBg}>
          <Ionicons name="image-outline" size={48} color="rgba(255,255,255,0.4)" />
        </View>
      )}

      {/* Dark gradient overlay for text readability */}
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.18)', 'rgba(0,0,0,0.72)']}
        style={styles.gradient}
      />

      {/* Status badge */}
      <View
        style={[
          styles.badge,
          isFound ? styles.badgeFound : styles.badgeLost,
        ]}
      >
        <Text style={styles.badgeText}>{isFound ? '✓ Found' : '⚠ Lost'}</Text>
      </View>

      {/* Overlay text */}
      <View style={styles.overlay}>
        <Text style={styles.slideTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <View style={styles.metaRow}>
          <Ionicons name="location-outline" size={13} color="rgba(255,255,255,0.85)" />
          <Text style={styles.slideLocation} numberOfLines={1}>
            {item.location}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

// ------ Hero Carousel ------
export function HeroCarousel({ items }: HeroCarouselProps) {
  const flatListRef = useRef<FlatList<Item>>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const autoScrollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isUserInteracting = useRef(false);

  const startAutoScroll = useCallback(() => {
    if (items.length <= 1) return;
    autoScrollRef.current = setInterval(() => {
      if (!isUserInteracting.current) {
        setActiveIndex((prev) => {
          const next = (prev + 1) % items.length;
          flatListRef.current?.scrollToIndex({ index: next, animated: true });
          return next;
        });
      }
    }, AUTO_SCROLL_INTERVAL);
  }, [items.length]);

  const stopAutoScroll = useCallback(() => {
    if (autoScrollRef.current) {
      clearInterval(autoScrollRef.current);
      autoScrollRef.current = null;
    }
  }, []);

  useEffect(() => {
    startAutoScroll();
    return () => stopAutoScroll();
  }, [startAutoScroll, stopAutoScroll]);

  const SNAP_INTERVAL = CARD_WIDTH + 12;

  const onScrollBeginDrag = () => {
    isUserInteracting.current = true;
    stopAutoScroll();
  };

  const onScrollEndDrag = () => {
    isUserInteracting.current = false;
    // Stop any existing timer then restart cleanly after a pause
    stopAutoScroll();
    setTimeout(() => {
      startAutoScroll();
    }, 1500);
  };

  const onMomentumScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / SNAP_INTERVAL);
    setActiveIndex(Math.max(0, Math.min(index, items.length - 1)));
  };

  const viewabilityConfig = useRef({ viewAreaCoveragePercentThreshold: 50 });
  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index !== null) {
        setActiveIndex(viewableItems[0].index);
      }
    }
  );

  if (items.length === 0) return null;

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <HeroSlide item={item} />}
        horizontal
        snapToInterval={CARD_WIDTH + 12}
        snapToAlignment="start"
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.flatListContent}
        onScrollBeginDrag={onScrollBeginDrag}
        onScrollEndDrag={onScrollEndDrag}
        onMomentumScrollEnd={onMomentumScrollEnd}
        viewabilityConfig={viewabilityConfig.current}
        onViewableItemsChanged={onViewableItemsChanged.current}
        getItemLayout={(_, index) => ({
          length: CARD_WIDTH + 12,
          offset: (CARD_WIDTH + 12) * index,
          index,
        })}
        initialNumToRender={3}
        maxToRenderPerBatch={3}
        windowSize={5}
      />

      {/* Pagination dots */}
      {items.length > 1 && (
        <View style={styles.dotsContainer}>
          {items.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, i === activeIndex ? styles.dotActive : styles.dotInactive]}
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  flatListContent: {
    paddingHorizontal: 16,
    gap: 12,
  },
  slide: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#1E293B',
    // Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius: 16,
    elevation: 8,
  },
  slideImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  placeholderBg: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    backgroundColor: '#1E3A5F',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: CARD_HEIGHT * 0.75,
  },
  badge: {
    position: 'absolute',
    top: 14,
    right: 14,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  badgeLost: {
    backgroundColor: 'rgba(239,68,68,0.88)',
  },
  badgeFound: {
    backgroundColor: 'rgba(22,163,74,0.88)',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
  },
  slideTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.3,
    marginBottom: 6,
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  slideLocation: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
    fontWeight: '500',
    flex: 1,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    gap: 6,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
  dotActive: {
    width: 20,
    backgroundColor: '#0796ee',
  },
  dotInactive: {
    width: 6,
    backgroundColor: '#CBD5E1',
  },
});
