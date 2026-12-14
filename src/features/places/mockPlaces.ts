import type { CategoryFilter, Place, PlacesLoader } from './types';

export const PLACE_CATEGORIES: readonly { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'hotels', label: 'Hotels' },
  { id: 'restaurants', label: 'Restaurants' },
  { id: 'cafes', label: 'Cafes' },
  { id: 'attractions', label: 'Attractions' },
  { id: 'parks', label: 'Parks' },
  { id: 'museums', label: 'Museums' },
];

// Fictional sample names and locations, not real business information.
export const MOCK_PLACES: readonly Place[] = [
  {
    id: 'sample-harbor-house',
    name: 'The Harbor House',
    category: 'hotels',
    location: 'Harbor Quarter',
    description: 'A waterside stay imagined for the TripMate sample collection.',
  },
  {
    id: 'sample-morning-light',
    name: 'Morning Light Cafe',
    category: 'cafes',
    location: 'Old Town',
    description: 'A little coffee stop in an imaginary neighborhood.',
  },
  {
    id: 'sample-willow-garden',
    name: 'Willow Garden',
    category: 'parks',
    location: 'West Quarter',
    description: 'A green escape created to help you explore the app.',
  },
  {
    id: 'sample-juniper-table',
    name: 'Juniper Table',
    category: 'restaurants',
    location: 'Market District',
    description: 'An illustrative place to gather around a table.',
  },
  {
    id: 'sample-skyline-lookout',
    name: 'Skyline Lookout',
    category: 'attractions',
    location: 'North Ridge',
    description: 'An imagined viewpoint for a different perspective.',
  },
  {
    id: 'sample-atlas-gallery',
    name: 'The Atlas Gallery of Stories and Everyday Things',
    category: 'museums',
    location: 'Arts Quarter',
    description: 'An imagined gallery for the stories hidden in ordinary objects.',
  },
  {
    id: 'sample-moorland-stay',
    name: 'Moorland Stay',
    category: 'hotels',
    location: 'Garden District',
    description: 'An imaginary home base for a slower kind of adventure.',
  },
  {
    id: 'sample-corner-cup',
    name: 'The Corner Cup',
    category: 'cafes',
    location: 'Station Quarter',
    description: 'A sample cafe for the small pauses between big plans.',
  },
  {
    id: 'sample-riverside-green',
    name: 'Riverside Green',
    category: 'parks',
    location: 'River District',
    description: 'An illustrative outdoor space beside an imaginary river.',
  },
  {
    id: 'sample-lantern-kitchen',
    name: 'Little Lantern Kitchen',
    category: 'restaurants',
    location: 'Lantern Lane',
    description: 'A fictional neighborhood kitchen in the sample collection.',
  },
  {
    id: 'sample-old-town-walkway',
    name: 'Old Town Walkway',
    category: 'attractions',
    location: 'Old Town',
    description: 'An imagined route through a neighborhood full of possibilities.',
  },
  {
    id: 'sample-city-memory',
    name: 'City Memory Museum',
    category: 'museums',
    location: 'Civic Quarter',
    description: 'A sample museum for the stories a city might hold.',
  },
];

export const loadMockPlaces: PlacesLoader = () => Promise.resolve(MOCK_PLACES);
