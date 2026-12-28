# Assignment 3 — Routing and Reactive Data Flow

```text
/login
/forbidden
/dashboard                         [authenticated shared layout]
  ├── index                         Dashboard
  ├── fields                        Fields registry [fields:view]
  │    └── :id                       Field details
  ├── weather                       [weather:view]
  ├── agrotechnology                [agro:view]
  ├── forecast                      [forecast:view]
  └── users                         [users:manage]
```

## URL-driven search
The Fields page stores its current search term in the `q` query parameter. Example: `/dashboard/fields?q=wheat`. This means a filtered view can be bookmarked, refreshed, or shared. The search input is synchronized with the URL.

## Reactive search flow
1. User types in the search field.
2. The component waits 350 ms (debounce) before dispatching `searchFields`.
3. Redux Toolkit `createAsyncThunk` calls the JSON Server API.
4. Axios receives the thunk AbortSignal so a previous request can be cancelled when a newer search starts.
5. Redux tracks pending, fulfilled and rejected states.
6. The latest request ID is checked before updating the state, preventing an older response from replacing newer search results.
7. The component re-renders from Redux state and shows loading, results or error feedback.

The debounce reduces redundant requests; aborting previous requests and request-ID checks protect against stale responses.
