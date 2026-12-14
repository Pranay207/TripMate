import type { CategoryFilter, Place } from './types';

export function filterPlaces(
  places: readonly Place[],
  query: string,
  category: CategoryFilter,
): readonly Place[] {
  const search = query.trim().toLowerCase();

  return places.filter(
    (place) =>
      (category === 'all' || place.category === category) &&
      place.name.toLowerCase().includes(search),
  );
}
