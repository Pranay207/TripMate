import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import type { Place } from '@/features/places/types';
import { useTheme } from '@/hooks/use-theme';

import { CATEGORY_PRESENTATION, PlaceArtwork } from './PlaceArtwork';

export function PlaceCard({ place, onPress }: { place: Place; onPress: (id: string) => void }) {
  const theme = useTheme();
  const category = CATEGORY_PRESENTATION[place.category];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${place.name}, ${category.label}, ${place.location}`}
      accessibilityHint="Opens information about this sample place"
      onPress={() => onPress(place.id)}
      style={({ pressed }) => [
        styles.card,
        {
          borderColor: theme.backgroundSelected,
          backgroundColor: theme.background,
          opacity: pressed ? 0.75 : 1,
        },
      ]}
    >
      <PlaceArtwork category={place.category} />
      <View style={styles.content}>
        <ThemedText style={styles.category} themeColor="textSecondary">
          {category.label.toUpperCase()}
        </ThemedText>
        <ThemedText numberOfLines={2} style={styles.name}>
          {place.name}
        </ThemedText>
        <View style={styles.bottomRow}>
          <ThemedText
            type="small"
            themeColor="textSecondary"
            style={styles.location}
            numberOfLines={1}
          >
            {place.location}
          </ThemedText>
          <View style={[styles.arrow, { backgroundColor: theme.backgroundElement }]}>
            <ThemedText style={styles.arrowText}>→</ThemedText>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, borderWidth: 1, borderRadius: 22, overflow: 'hidden', minWidth: 0 },
  content: { padding: 18, gap: 8 },
  category: { fontSize: 10, lineHeight: 15, fontWeight: 700, letterSpacing: 1.6 },
  name: { fontSize: 21, lineHeight: 27, fontWeight: 600 },
  bottomRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 3 },
  location: { flex: 1 },
  arrow: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowText: { fontSize: 20, lineHeight: 23, fontWeight: 500 },
});
