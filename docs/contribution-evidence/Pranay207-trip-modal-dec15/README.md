# Trip details dialog clipping: browser reproduction

Tested source: `bb5842f6e3bc7b6b23830b06a22d43c55a1cc1eb` from upstream `main` on December 15, 2026.
The application source and dependency lockfile were unchanged during the browser reproduction.

## Reproduce

1. Install the locked dependencies with `npm ci`.
2. Run `npx expo export --platform web`, then `npx expo serve --port 4198`.
3. Open `/trips`, and select **Kyoto & Nara Escape**.
4. Set the browser viewport to **320 × 568 CSS pixels**.
5. Try scrolling downward over the trip description.

The committed mock trip data is sufficient. No backend, account or new trip data is required.

## Observed result

At 320 × 568, the centered dialog panel is approximately **750.33px** high and extends
from **−91.17px to 659.17px**. The close button is entirely above the viewport;
Saved places is entirely below it. Explore places is partially clipped.

| Control | Top (CSS px) | Bottom (CSS px) |
| --- | ---: | ---: |
| Close trip details | −76.17 | −41.17 |
| Explore places | 545.17 | 584.50 |
| Saved places | 594.50 | 635.17 |

A downward page scroll over the visible description did not change the panel or
button positions. The dialog contains no vertically scrollable descendant.
The before/after screenshots and raw DOM measurements preserve that observation.

At **360 × 640**, the close button is partially clipped (top −5.50px). At the
**1280 × 720** desktop control, all three controls are within the viewport.

![320 × 568 before scrolling](phone-320x568-before.jpg)
![320 × 568 after scrolling](phone-320x568-after-scroll.jpg)

[360 × 640](phone-360x640.jpg) · [desktop control](desktop.jpg) · [raw measurements](observations.json)

## Expected result and suggested scope

Keep the close and navigation actions reachable on short/narrow viewports.
Constrain the panel to the available height and make overflowing dialog content
scrollable while preserving safe padding and the existing navigation callbacks.

The [current dialog component](https://github.com/opencodeiiita/TripMate/blob/bb5842f6e3bc7b6b23830b06a22d43c55a1cc1eb/src/components/trips/TripDetailsModal.tsx) centers an unconstrained panel,
uses `overflow: hidden`, includes a fixed-height image and lays out its content
inside ordinary Views. There is no ScrollView in the dialog.

## Verification and limits

- Production Expo Web export passed. The reproduction uses this real production build in Chromium.
- The 320 × 568 geometry was recorded before and after an actual downward scroll action.
- The desktop control and 360 × 640 measurements were captured in the same session.
- Browser viewport overrides were reset after testing. Screenshots contain only the committed mock trip data.
- Native Android/iOS and physical device accessibility were not tested.
- The existing TypeScript check reports CSS declaration errors in `animated-icon.web.tsx` and `theme.ts`; its exact output is retained in `typecheck.log`.
- The lint command bootstrapped temporary ESLint dependencies/configuration and then reported a hook error. Its output is retained in `lint-attempt.log`. Those generated package/configuration changes were restored before export and browser testing; the original locked dependency versions were unchanged. This is not a claim that the committed baseline passes lint or TypeScript.

`provenance.json` records source, commands, outcomes and artifact hashes. No application fix is included here; the upstream issue requests triage and assignment first.
