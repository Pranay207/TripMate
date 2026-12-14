# Explore screen

Issue: [#57](https://github.com/opencodeiiita/TripMate/issues/57)

The Explore tab uses twelve fictional places, with two examples for each of the six
categories. Names and locations are sample content. The category illustrations are
decorative React Native views; there are no remote images, business ratings, prices,
opening hours, API keys, or API requests.

`filterPlaces` applies trimmed, case-insensitive name search and category filtering
together. Selecting All removes the category restriction while retaining the search;
Clear search retains the category. Reset filters clears both. Cards share one
`PlaceCard` component and a stable place ID. The list has one column on narrow screens
and two from 680 pixels, within the existing content width.

## Details navigation

The maintainer [confirmed the route contract](https://github.com/opencodeiiita/TripMate/issues/57#issuecomment-7703656719):

```tsx
router.push({ pathname: '/place/[id]', params: { id: place.id } });
```

The current repository has no `src/app/place/[id].tsx`. The maintainer explicitly
requested navigation preparation only; the actual screen belongs to a separate issue.
This submission adds no competing route or details screen. A local `Href` assertion
bridges the approved future destination until Expo can generate its route type.
Remove that assertion when the route is added.

The browser check tapped the long-name museum card and reached
`/place/sample-atlas-gallery`. The router currently displays its unmatched screen at
that URL because the destination has not been implemented. Going back restores Explore.
This verifies the requested navigation contract, not a completed details screen.

## Validation

Run with Node 22 and the repository's npm lockfile:

```sh
npm ci
npm run lint -- --no-cache
npx tsc --noEmit
npm run test:places
npx expo start --offline --port 8097
npx expo export --platform web --output-dir /path/to/temporary/export
```

Lint, TypeScript, all nine filter/data tests, and the production web export passed on
14 December 2026. Browser checks covered each category, combined search/category
filtering, whitespace and case handling, clearing search, no results, reset, long
names, both color schemes, and the five existing navigation tabs. The 320, 360, and
800 pixel viewports had no document horizontal overflow. Android and iOS were not
tested on a device or emulator.

The existing lint script lacked its required ESLint packages and configuration.
The Expo CLI supplied the matching development dependencies and flat config. Two
baseline lint errors were fixed without changing displayed copy or the initial
server palette: the Trips apostrophe is escaped, and web color-scheme hydration
uses React's server/client snapshots. `src/expo.d.ts` references the SDK's CSS and
web ambient types so TypeScript also succeeds on a clean checkout.

## Screenshots

These are captures of the running local web app, not design mockups.

| State | Capture |
| --- | --- |
| Light, 360 pixels | [mobile-light.jpg](screenshots/explore/mobile-light.jpg) |
| Dark, 360 pixels | [mobile-dark.jpg](screenshots/explore/mobile-dark.jpg) |
| Name search and Cafes category | [mobile-filtered.jpg](screenshots/explore/mobile-filtered.jpg) |
| Empty search | [mobile-empty.jpg](screenshots/explore/mobile-empty.jpg) |
| Long museum name | [mobile-long-name.jpg](screenshots/explore/mobile-long-name.jpg) |
| Light, 800 pixels | [tablet-light.jpg](screenshots/explore/tablet-light.jpg) |
| Loading fixture | [mobile-loading-fixture.jpg](screenshots/explore/mobile-loading-fixture.jpg) |
| Error fixture | [mobile-error-fixture.jpg](screenshots/explore/mobile-error-fixture.jpg) |

Loading and error/retry were checked using temporary local loader fixtures: one
held the promise pending; another rejected the first attempt and returned the
sample collection on retry. Try again restored all twelve places. These captures
are fixture checks, not network outages. The normal loader was restored byte for
byte before final validation and is the only loader committed.

The observed checks are recorded in [browser-checks.json](screenshots/explore/browser-checks.json).
