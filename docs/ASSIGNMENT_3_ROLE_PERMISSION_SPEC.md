# Assignment 3 — Role and Permission Specification

## Demo authentication
This prototype uses a local demo account selector. It has no passwords, server-side identity provider, or production authentication. The selected user is held in the Redux store and is reset on page reload.

| Role | Dashboard | Fields | Weather | Agrotechnology | Forecast | Users |
|---|---|---|---|---|---|---|
| Administrator | View | View + manage | View + manage | View + manage | View | Manage |
| Manager | View | View + manage | View + manage | View + manage | View | No access |
| Regular User | View | View | View | No access | View | No access |

## Protected routes
- `/dashboard` — authenticated users.
- `/dashboard/fields` and `/dashboard/fields/:id` — `fields:view`.
- `/dashboard/weather` — `weather:view`.
- `/dashboard/agrotechnology` — `agro:view`.
- `/dashboard/forecast` — `forecast:view`.
- `/dashboard/users` — `users:manage` (Administrator only).

Unauthenticated navigation redirects to `/login`. Authenticated users without the required permission are redirected to `/forbidden`.

## Security limitation
This is client-side route and UI access control for an educational demonstration. It is not a security boundary: production systems must authenticate users and authorize every protected API request on the server.
