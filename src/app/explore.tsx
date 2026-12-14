import { router, type Href, type HrefObject } from 'expo-router';
import { useRef, useState, type ComponentRef } from 'react';
import {
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PlaceCard } from '@/components/places/PlaceCard';
import { PlacesState } from '@/components/places/PlacesState';
import { ThemedText } from '@/components/themed-text';
import { BottomTabInset, MaxContentWidth } from '@/constants/theme';
import { filterPlaces } from '@/features/places/filterPlaces';
import { PLACE_CATEGORIES } from '@/features/places/mockPlaces';
import type { CategoryFilter, Place } from '@/features/places/types';
import { usePlaces } from '@/features/places/usePlaces';
import { useTheme } from '@/hooks/use-theme';

export default function ExploreScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const searchInput = useRef<ComponentRef<typeof TextInput>>(null);
  const { resource, retry } = usePlaces();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [searchFocused, setSearchFocused] = useState(false);
  const dark = theme.background === '#000000';
  const accent = dark ? '#9BC9FF' : '#1764B8';
  const columns = width >= 680 ? 2 : 1;
  const places = resource.status === 'ready' ? resource.places : [];
  const visiblePlaces = filterPlaces(places, query, category);

  const resetFilters = () => {
    setQuery('');
    setCategory('all');
  };

  const openPlace = (id: string) => {
    searchInput.current?.blur();
    // Maintainer-approved contract; the separate Details issue will create this route.
    // Keep this assertion local until /place/[id] exists in generated route types.
    const destination: HrefObject = { pathname: '/place/[id]', params: { id } };
    router.push(destination as Href);
  };

  const header = (
    <View style={styles.header}>
      <View style={styles.introduction}>
        <ThemedText style={[styles.eyebrow, { color: accent }]}>
          YOUR NEXT LITTLE ADVENTURE
        </ThemedText>
        <ThemedText style={styles.title} accessibilityRole="header">
          Explore places
        </ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.subtitle}>
          Find a new corner. Make it a favorite.
        </ThemedText>
      </View>

      <View
        style={[
          styles.search,
          {
            backgroundColor: theme.backgroundElement,
            borderColor: searchFocused ? accent : theme.backgroundElement,
          },
        ]}
      >
        <View
          accessible={false}
          importantForAccessibility="no-hide-descendants"
          style={styles.searchIcon}
        >
          <View style={[styles.searchRing, { borderColor: theme.textSecondary }]} />
          <View style={[styles.searchHandle, { backgroundColor: theme.textSecondary }]} />
        </View>
        <TextInput
          ref={searchInput}
          accessibilityLabel="Search places by name"
          placeholder="Search places..."
          placeholderTextColor={theme.textSecondary}
          value={query}
          onChangeText={setQuery}
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          returnKeyType="search"
          autoCorrect={false}
          style={[styles.searchInput, { color: theme.text }]}
        />
        {query.length > 0 && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear search"
            onPress={() => {
              setQuery('');
              searchInput.current?.focus();
            }}
            style={styles.clearSearch}
          >
            <ThemedText style={styles.clearText}>×</ThemedText>
          </Pressable>
        )}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScroll}
        contentContainerStyle={styles.categories}
      >
        {PLACE_CATEGORIES.map((item) => {
          const selected = item.id === category;
          return (
            <Pressable
              key={item.id}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              accessibilityLabel={`Filter by ${item.label}`}
              onPress={() => setCategory(item.id)}
              style={({ pressed }) => [
                styles.categoryChip,
                {
                  backgroundColor: selected
                    ? dark
                      ? '#C7E0FF'
                      : '#1764B8'
                    : theme.backgroundElement,
                  opacity: pressed ? 0.75 : 1,
                },
              ]}
            >
              <ThemedText
                style={[
                  styles.categoryText,
                  { color: selected ? (dark ? '#143A66' : '#FFFFFF') : theme.textSecondary },
                ]}
              >
                {item.label}
              </ThemedText>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.resultsHeading}>
        <View style={styles.collectionTitle}>
          <ThemedText style={styles.sectionTitle} accessibilityRole="header">
            A little inspiration
          </ThemedText>
          <ThemedText style={styles.collectionLabel} themeColor="textSecondary">
            SAMPLE COLLECTION
          </ThemedText>
        </View>
        <ThemedText type="small" themeColor="textSecondary" accessibilityLiveRegion="polite">
          {resource.status === 'ready'
            ? `${visiblePlaces.length} ${visiblePlaces.length === 1 ? 'place' : 'places'}`
            : resource.status === 'loading'
              ? 'Loading…'
              : 'Unavailable'}
        </ThemedText>
      </View>
    </View>
  );

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <FlatList<Place>
        key={columns}
        data={visiblePlaces}
        numColumns={columns}
        keyExtractor={(place) => place.id}
        renderItem={({ item }) => <PlaceCard place={item} onPress={openPlace} />}
        columnWrapperStyle={columns === 2 ? styles.columns : undefined}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={header}
        ListEmptyComponent={
          resource.status === 'loading' ? (
            <PlacesState status="loading" />
          ) : resource.status === 'error' ? (
            <PlacesState status="error" onRetry={retry} />
          ) : (
            <PlacesState status="empty" onReset={resetFilters} />
          )
        }
        ListFooterComponent={
          resource.status === 'ready' ? (
            <ThemedText type="small" themeColor="textSecondary" style={styles.footer}>
              Names and locations in this sample collection are fictional.
            </ThemedText>
          ) : undefined
        }
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentInset={{ ...insets, bottom: insets.bottom + BottomTabInset + 16 }}
        contentContainerStyle={[
          styles.list,
          Platform.OS === 'android'
            ? {
                paddingTop: insets.top + 28,
                paddingBottom: insets.bottom + BottomTabInset + 28,
                paddingLeft: Math.max(insets.left, 24),
                paddingRight: Math.max(insets.right, 24),
              }
            : Platform.OS === 'web'
              ? styles.webList
              : styles.iosList,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  list: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: 24,
    flexGrow: 1,
  },
  webList: { paddingTop: 36, paddingBottom: 128 },
  iosList: { paddingTop: 28, paddingBottom: 28 },
  header: { gap: 24, marginBottom: 18 },
  introduction: { gap: 8 },
  eyebrow: { fontSize: 10, lineHeight: 16, fontWeight: 700, letterSpacing: 1.7 },
  title: { fontSize: 39, lineHeight: 46, fontWeight: 600, letterSpacing: -1.2 },
  subtitle: { fontSize: 15, lineHeight: 23 },
  search: {
    minHeight: 58,
    borderRadius: 17,
    borderWidth: 2,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 18,
    paddingRight: 6,
    gap: 14,
  },
  searchIcon: { width: 19, height: 19, marginRight: 2 },
  searchRing: { width: 15, height: 15, borderWidth: 1.8, borderRadius: 8 },
  searchHandle: {
    width: 7,
    height: 1.8,
    position: 'absolute',
    right: -1,
    bottom: 1,
    transform: [{ rotate: '45deg' }],
  },
  searchInput: { flex: 1, minWidth: 0, fontSize: 16, paddingVertical: 12 },
  clearSearch: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  clearText: { fontSize: 25, lineHeight: 29 },
  categoryScroll: { marginHorizontal: -24 },
  categories: { gap: 8, paddingHorizontal: 24 },
  categoryChip: {
    minHeight: 48,
    paddingHorizontal: 19,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryText: { fontSize: 14, lineHeight: 20, fontWeight: 600 },
  resultsHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 4,
  },
  collectionTitle: { flex: 1, gap: 4 },
  sectionTitle: { fontSize: 20, lineHeight: 27, fontWeight: 600 },
  collectionLabel: { fontSize: 9, lineHeight: 14, fontWeight: 600, letterSpacing: 1.7 },
  columns: { gap: 16 },
  separator: { height: 16 },
  footer: {
    fontSize: 12,
    lineHeight: 19,
    marginTop: 24,
    textAlign: 'center',
    paddingHorizontal: 10,
  },
});
