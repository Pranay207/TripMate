export type PlaceCategory =
  'hotels' | 'restaurants' | 'cafes' | 'attractions' | 'parks' | 'museums';

export type CategoryFilter = 'all' | PlaceCategory;

export type Place = {
  readonly id: string;
  readonly name: string;
  readonly category: PlaceCategory;
  readonly location: string;
  readonly description: string;
};

export type PlacesLoader = () => Promise<readonly Place[]>;
