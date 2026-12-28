# Assignment 2 — Performance Profiling and Optimization

## Changes in the optimized version

1. **Large dataset:** `db.json` now contains 2,000 field records. The weather, agrotechnology and forecast collections remain small sample collections; the additional field rows are synthetic test data.
2. **Virtualization:** `VirtualizedFields.tsx` renders only the visible rows plus an overscan window. The full list remains scrollable, but React does not create 2,000 row elements at once.
3. **Memoization:** `FieldRow` and `FieldCount` use `React.memo`; filtering uses `useMemo`; the search and scroll handlers use `useCallback`.
4. **Loading optimization:** route components are loaded with `React.lazy` and `Suspense`, allowing Vite to create route-level chunks.

## Initial and optimized versions

The original `App.tsx` and `FieldsPage.tsx` are preserved in `docs/initial-version/`. They show the eager route imports and ordinary full-list rendering used as the baseline implementation. The optimized implementation is in `src/`.

## How to profile

Use the same browser, machine, viewport, dataset and network conditions for both versions.

- React DevTools Profiler: record opening the Fields page, typing into search, and scrolling. Compare commit duration and the number of rendered row components.
- Chrome DevTools Performance: record page navigation and scrolling. Inspect scripting, rendering and long tasks.
- Chrome DevTools Network: disable cache and compare the initial document load with navigation to a route. Check emitted JS chunks after `npm run build`.
- Lighthouse: run at least three times under the same conditions and report the median. Keep throttling settings identical.

## Results table — fill with measurements from your machine

| Metric | Initial version | Optimized version | Change |
|---|---:|---:|---:|
| Fields route initial render (ms) | Measure | Measure | Calculate |
| React commit duration while searching (ms) | Measure | Measure | Calculate |
| DOM row elements after load (count) | Measure | Measure | Calculate |
| Initial JS transferred (KB) | Measure | Measure | Calculate |
| Lighthouse Performance score | Measure | Measure | Calculate |

Percentage improvement for metrics where lower is better: `(initial - optimized) / initial × 100%`.
For Lighthouse score, report the point difference or relative percentage separately. Do not invent or estimate results; use screenshots and actual browser measurements.

## Trade-offs

Virtualization reduces DOM size and rendering work, but adds scroll calculations and requires a predictable row height. Memoization avoids repeated work when dependencies are unchanged, but adds complexity and is only useful when stable props/dependencies are maintained. Route splitting reduces the initial JavaScript payload, while a route's code is downloaded when the user first visits it; this can introduce a short loading fallback.

## Build and run

```bash
npm install
npm run api
npm run dev
```

Run `npm run build` to generate production chunks in `dist/`. The forecast values remain illustrative mock values; this assignment adds performance test data, not a trained forecasting model.
