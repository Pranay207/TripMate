import assert from 'node:assert/strict';
import { Buffer } from 'node:buffer';
import fs from 'node:fs';
import { test } from 'node:test';
import ts from 'typescript';

async function loadSource(relativePath) {
  const filename = new URL(`../${relativePath}`, import.meta.url);
  const source = fs.readFileSync(filename, 'utf8');
  const { outputText, diagnostics } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
    reportDiagnostics: true,
  });
  assert.equal(diagnostics.length, 0);
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
}

const { filterPlaces } = await loadSource('src/features/places/filterPlaces.ts');
const { MOCK_PLACES, PLACE_CATEGORIES, loadMockPlaces } = await loadSource(
  'src/features/places/mockPlaces.ts',
);

test('All with a blank query returns the entire collection in order', () => {
  assert.deepEqual(filterPlaces(MOCK_PLACES, '', 'all'), MOCK_PLACES);
  assert.deepEqual(filterPlaces(MOCK_PLACES, '   ', 'all'), MOCK_PLACES);
});

test('all six categories have sample places and exclude other categories', () => {
  assert.deepEqual(
    PLACE_CATEGORIES.map((item) => item.label),
    ['All', 'Hotels', 'Restaurants', 'Cafes', 'Attractions', 'Parks', 'Museums'],
  );
  for (const category of PLACE_CATEGORIES.slice(1)) {
    const result = filterPlaces(MOCK_PLACES, '', category.id);
    assert.ok(result.length > 0, `${category.label} has sample places`);
    assert.ok(result.every((place) => place.category === category.id));
  }
});

test('name search ignores case and surrounding whitespace', () => {
  assert.deepEqual(
    filterPlaces(MOCK_PLACES, '  MORNING light  ', 'all').map((place) => place.id),
    ['sample-morning-light'],
  );
});

test('the search matches names rather than location-only text', () => {
  assert.equal(filterPlaces(MOCK_PLACES, 'Harbor Quarter', 'all').length, 0);
});

test('name and category filters combine using AND', () => {
  assert.equal(filterPlaces(MOCK_PLACES, 'morning', 'cafes').length, 1);
  assert.equal(filterPlaces(MOCK_PLACES, 'morning', 'hotels').length, 0);
  assert.deepEqual(
    filterPlaces(MOCK_PLACES, 'garden', 'parks').map((place) => place.id),
    ['sample-willow-garden'],
  );
});

test('All removes the category restriction while keeping an active name search', () => {
  assert.equal(filterPlaces(MOCK_PLACES, 'morning', 'hotels').length, 0);
  assert.equal(filterPlaces(MOCK_PLACES, 'morning', 'all').length, 1);
  assert.equal(filterPlaces(MOCK_PLACES, '', 'all').length, MOCK_PLACES.length);
});

test('unknown names produce an empty collection', () => {
  assert.deepEqual(filterPlaces(MOCK_PLACES, 'a place that is not in this collection', 'all'), []);
  assert.deepEqual(filterPlaces([], '', 'all'), []);
});

test('filtering preserves the input data and full long names', () => {
  const original = JSON.stringify(MOCK_PLACES);
  const longPlace = MOCK_PLACES.find((place) => place.id === 'sample-atlas-gallery');
  assert.ok(longPlace.name.length > 40);
  assert.equal(filterPlaces(MOCK_PLACES, longPlace.name, 'museums')[0].id, longPlace.id);
  assert.equal(JSON.stringify(MOCK_PLACES), original);
});

test('the local loader supplies unique stable place IDs without network access', async () => {
  const places = await loadMockPlaces();
  assert.equal(new Set(places.map((place) => place.id)).size, places.length);
  assert.ok(
    places.every((place) => place.id.startsWith('sample-') && place.id.trim() === place.id),
  );
  assert.deepEqual(places, MOCK_PLACES);
});
