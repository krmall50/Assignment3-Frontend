# GrainYield — Agricultural Yield Forecasting Platform

A React + TypeScript single-page application prototype for exploring grain-field data and presenting illustrative yield forecasts. It is aligned with the dissertation topic **“Development of a grain crop yield forecasting model based on meteorological and agrotechnological data.”**

## Features
- Dashboard with field count, mean illustrative forecast and a yield comparison chart.
- Field registry with field area, region, crop and soil.
- Meteorological records: temperature, precipitation, humidity and wind.
- Agrotechnological records: sowing date, seed variety, fertilizer, irrigation and tillage.
- Forecast page that requests an illustrative prediction and displays its input context.
- Redux Toolkit for shared application state and async thunks for API requests.
- Loading, success and error states.

## Technology
React, TypeScript, Vite, React Router, Redux Toolkit, React Redux, Axios, Recharts and JSON Server.

## Requirements
Node.js 18+ and npm.

## Run locally
Open two terminals in the project directory.

Terminal 1 — start the mock REST API:
```bash
npm install
npm run api
```
The API is available at `http://localhost:3001`.

Terminal 2 — start the frontend:
```bash
npm run dev
```
Open the local URL printed by Vite (normally `http://localhost:5173`).

Production build:
```bash
npm run build
npm run preview
```

## API endpoints
- `GET /fields`
- `GET /weather`
- `GET /agrotechnology`
- `GET /forecasts`
- `POST /forecasts`

## Architecture
The application uses feature-oriented organization. `app/` configures routing and the Redux store; `features/` groups code by domain; `shared/` contains reusable UI and API infrastructure. UI components do not call the HTTP client directly. Async thunks coordinate requests and Redux slices store request status and returned data.

## Important scientific limitation
The forecast values in `db.json` and the demo calculation in the frontend are **illustrative mock data**, not outputs of a trained or validated scientific model. They must not be used for agronomic decisions. The intended future integration point is a separately developed forecasting service exposed through a REST API.

## Assignment 2 — Performance optimization

This version includes a 2,000-record synthetic field dataset, a searchable virtualized field registry, memoized row rendering, memoized filtering and stable callbacks, and lazy-loaded routes. See [the performance assignment notes](docs/ASSIGNMENT_2_PERFORMANCE.md) for the profiling procedure, baseline snapshots, trade-offs, and a results table to complete with measurements from your machine.

The baseline `App.tsx` and `FieldsPage.tsx` are preserved under `docs/initial-version/` for comparison. The additional field records are synthetic performance-test data and do not represent real farms.

## Assignment 3 — Reactive Processing, Routing and RBAC

### Run locally
```bash
npm install
npm run api
npm run dev
```
Open the Vite URL and choose a demo account on the login screen:
- Administrator: access to all modules, including Users & roles.
- Manager: manage field, weather and agrotechnology modules; no Users & roles.
- Regular User: read-only access to dashboard, fields, weather and forecast.

### Assignment 3 features
- Redux Toolkit async thunks with loading, success and error states.
- Debounced field search using the `q` query parameter, AbortSignal cancellation and latest-request protection.
- Nested dashboard routes and shared layout.
- Dynamic field route `/dashboard/fields/:id`.
- Query-string filtering, e.g. `/dashboard/fields?q=wheat`.
- Lazy-loaded route components.
- Protected routes and role-specific navigation.
- Routing diagram: `docs/assignment-3-routing-architecture.svg`.
- Role/permission specification: `docs/ASSIGNMENT_3_ROLE_PERMISSION_SPEC.md`.
- Reactive data flow: `docs/ASSIGNMENT_3_ROUTING.md`.

### Important limitation
Authentication and authorization are client-side demo features. A production system must enforce identity and permissions on the backend API as well.
