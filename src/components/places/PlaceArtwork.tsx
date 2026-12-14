import { StyleSheet, View } from 'react-native';

import type { PlaceCategory } from '@/features/places/types';

export const CATEGORY_PRESENTATION: Record<
  PlaceCategory,
  { label: string; background: string; accent: string; ground: string }
> = {
  hotels: { label: 'Hotel', background: '#E6EDF9', accent: '#48669A', ground: '#CCD9ED' },
  restaurants: { label: 'Restaurant', background: '#FAEBDD', accent: '#BF694B', ground: '#F1D8C2' },
  cafes: { label: 'Cafe', background: '#F2EAE0', accent: '#866951', ground: '#E1D3C2' },
  attractions: { label: 'Attraction', background: '#E5EDF5', accent: '#567D96', ground: '#D0E0E9' },
  parks: { label: 'Park', background: '#E6EFE4', accent: '#5B8065', ground: '#CBDDC7' },
  museums: { label: 'Museum', background: '#EEE8F4', accent: '#8B72A3', ground: '#DDD0E9' },
};

/** Local, decorative placeholders: these do not depict real businesses. */
export function PlaceArtwork({
  category,
  height = 158,
}: {
  category: PlaceCategory;
  height?: number;
}) {
  const palette = CATEGORY_PRESENTATION[category];

  return (
    <View
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      style={[styles.artwork, { height, backgroundColor: palette.background }]}
    >
      <View style={[styles.sun, { backgroundColor: palette.ground }]} />
      <View style={[styles.ground, { backgroundColor: palette.ground }]} />

      {category === 'hotels' && (
        <View style={[styles.hotel, { backgroundColor: palette.accent }]}>
          <View style={styles.roof} />
          <View style={styles.windows}>
            {Array.from({ length: 6 }, (_, index) => (
              <View key={index} style={styles.window} />
            ))}
          </View>
          <View style={styles.door} />
        </View>
      )}

      {category === 'cafes' && (
        <>
          <View style={[styles.cupHandle, { borderColor: palette.accent }]} />
          <View style={[styles.cup, { backgroundColor: palette.accent }]}>
            <View style={styles.coffee} />
          </View>
          <View style={styles.saucer} />
          {[0, 1, 2].map((index) => (
            <View
              key={index}
              style={[
                styles.steam,
                { marginLeft: -19 + index * 17, backgroundColor: palette.accent },
              ]}
            />
          ))}
        </>
      )}

      {category === 'restaurants' && (
        <>
          <View style={styles.plate}>
            <View style={[styles.plateInner, { borderColor: palette.ground }]}>
              <View style={[styles.leaf, { backgroundColor: palette.accent }]} />
            </View>
          </View>
          <View style={[styles.utensil, { marginLeft: -70, backgroundColor: palette.accent }]} />
          <View style={[styles.utensil, { marginLeft: 67, backgroundColor: palette.accent }]} />
        </>
      )}

      {category === 'parks' && (
        <>
          <View style={[styles.trunk, { marginLeft: -32 }]} />
          <View style={[styles.trunk, { marginLeft: 31 }]} />
          <View style={[styles.tree, { marginLeft: -66, backgroundColor: palette.accent }]} />
          <View style={[styles.tree, styles.smallTree, { backgroundColor: '#86A68A' }]} />
        </>
      )}

      {category === 'attractions' && (
        <>
          <View style={[styles.mountain, { marginLeft: -88, borderBottomColor: palette.accent }]} />
          <View style={[styles.mountain, styles.farMountain, { borderBottomColor: '#8AA9BC' }]} />
        </>
      )}

      {category === 'museums' && (
        <>
          <View style={[styles.pediment, { borderBottomColor: palette.accent }]} />
          <View style={styles.columns}>
            {[0, 1, 2, 3].map((index) => (
              <View key={index} style={[styles.column, { backgroundColor: palette.accent }]} />
            ))}
          </View>
          <View style={[styles.plinth, { backgroundColor: palette.accent }]} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  artwork: { overflow: 'hidden', width: '100%', position: 'relative' },
  sun: { position: 'absolute', width: 46, height: 46, borderRadius: 23, top: 20, right: '19%' },
  ground: {
    position: 'absolute',
    bottom: -26,
    height: 72,
    width: '140%',
    left: '-20%',
    borderRadius: 160,
  },
  hotel: {
    position: 'absolute',
    width: 100,
    height: 95,
    left: '50%',
    marginLeft: -50,
    bottom: 22,
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
  },
  roof: {
    position: 'absolute',
    height: 7,
    left: -6,
    right: -6,
    top: 5,
    backgroundColor: 'rgba(255,255,255,0.35)',
    borderRadius: 3,
  },
  windows: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, padding: 18, paddingTop: 22 },
  window: {
    width: 14,
    height: 14,
    backgroundColor: '#F8F6EE',
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  door: {
    width: 18,
    height: 21,
    backgroundColor: '#E6EDF9',
    position: 'absolute',
    bottom: 0,
    left: 41,
    borderTopLeftRadius: 9,
    borderTopRightRadius: 9,
  },
  cup: {
    position: 'absolute',
    width: 72,
    height: 56,
    left: '50%',
    marginLeft: -36,
    bottom: 36,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
  },
  cupHandle: {
    position: 'absolute',
    width: 35,
    height: 35,
    left: '50%',
    marginLeft: 22,
    bottom: 49,
    borderWidth: 6,
    borderRadius: 14,
  },
  coffee: {
    height: 12,
    borderRadius: 36,
    backgroundColor: '#D3BEA4',
    marginTop: -4,
    marginHorizontal: 4,
  },
  saucer: {
    position: 'absolute',
    width: 100,
    height: 7,
    left: '50%',
    marginLeft: -50,
    bottom: 29,
    borderRadius: 8,
    backgroundColor: '#FBF7F1',
  },
  steam: {
    position: 'absolute',
    width: 3,
    height: 19,
    borderRadius: 3,
    left: '50%',
    bottom: 107,
    opacity: 0.4,
  },
  plate: {
    position: 'absolute',
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: '#FFFBF6',
    left: '50%',
    marginLeft: -52,
    bottom: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  plateInner: {
    width: 80,
    height: 80,
    borderWidth: 2,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  leaf: {
    width: 28,
    height: 48,
    borderTopLeftRadius: 28,
    borderBottomRightRadius: 28,
    transform: [{ rotate: '30deg' }],
  },
  utensil: { position: 'absolute', width: 4, height: 79, borderRadius: 2, left: '50%', bottom: 31 },
  trunk: {
    position: 'absolute',
    width: 7,
    height: 45,
    bottom: 23,
    left: '50%',
    backgroundColor: '#827664',
  },
  tree: { position: 'absolute', width: 76, height: 83, borderRadius: 40, left: '50%', bottom: 47 },
  smallTree: { width: 58, height: 65, marginLeft: 6, bottom: 42 },
  mountain: {
    position: 'absolute',
    width: 0,
    height: 0,
    left: '50%',
    bottom: 23,
    borderLeftWidth: 64,
    borderRightWidth: 64,
    borderBottomWidth: 91,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  farMountain: { marginLeft: -2, borderLeftWidth: 43, borderRightWidth: 43, borderBottomWidth: 63 },
  pediment: {
    position: 'absolute',
    width: 0,
    height: 0,
    left: '50%',
    marginLeft: -67,
    bottom: 82,
    borderLeftWidth: 67,
    borderRightWidth: 67,
    borderBottomWidth: 30,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  columns: {
    position: 'absolute',
    width: 110,
    left: '50%',
    marginLeft: -55,
    bottom: 29,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  column: { width: 14, height: 50, borderRadius: 2 },
  plinth: {
    position: 'absolute',
    width: 134,
    height: 9,
    borderRadius: 2,
    left: '50%',
    marginLeft: -67,
    bottom: 19,
  },
});
