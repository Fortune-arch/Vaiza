# Vaiza

Real-estate rental platform (React + Vite frontend, Node.js + Express API with JSON-file storage).

## Stack

- **Frontend:** React 19, Vite 8, Tailwind CSS 4, React Router 7
- **Backend:** Node.js, Express 4, JSON-file persistence (`server/data/db.json`)

## Getting started

Two terminals:

```bash
# Terminal 1 — API server (http://localhost:4000)
npm run dev:server

# Terminal 2 — Vite dev server (http://localhost:5173)
npm run dev
```

The Vite dev server proxies `/api` requests to the API server.

## API

| Method | Endpoint                        | Description                         |
| ------ | ------------------------------- | ----------------------------------- |
| POST   | `/api/auth/login`               | Login or create a user, returns token |
| GET    | `/api/auth/me`                  | Current user (Bearer token)         |
| POST   | `/api/auth/verify-nin`          | Mark NIN verified                   |
| POST   | `/api/auth/verify-landlord`     | Mark landlord verified              |
| POST   | `/api/auth/logout`              | Invalidate session                  |
| GET    | `/api/listings`                 | All property listings               |
| GET    | `/api/listings/:id`             | Single listing                      |
| GET    | `/api/tenant`                   | Saved ids + bookings for user       |
| POST   | `/api/tenant/saved/:listingId`  | Save a property                     |
| DELETE | `/api/tenant/saved/:listingId`  | Unsave a property                   |
| POST   | `/api/tenant/bookings`          | Create a booking                    |
| PATCH  | `/api/tenant/bookings/:id`      | Update a booking                    |
| GET    | `/api/agent`                    | Agent dashboard data                |
| POST   | `/api/agent/properties`         | Attach a property                   |
| PATCH  | `/api/agent/properties/:id`     | Update an attached property         |
| POST   | `/api/agent/appointments`       | Create an appointment               |
| PATCH  | `/api/agent/appointments/:id`   | Update an appointment               |
| POST   | `/api/agent/requests/:id/respond` | Accept/decline an inspection request |
| POST   | `/api/agent/reviews/:id/flag`   | Toggle review flag                  |
| POST   | `/api/agent/transactions`       | Add a transaction                   |
| PUT    | `/api/agent/availability`       | Save agent availability             |
| POST   | `/api/agent/appeals`            | File a no-show appeal               |
| GET    | `/api/landlord`                 | Landlord dashboard data             |
| PATCH  | `/api/landlord/profile`         | Update landlord profile             |
| POST   | `/api/landlord/properties`      | Add a property                      |
| PATCH  | `/api/landlord/properties/:id`  | Update a property                   |
| DELETE | `/api/landlord/properties/:id`  | Remove a property                   |
| POST   | `/api/landlord/agents/invite`   | Invite an agent                     |
| POST   | `/api/landlord/self-agent`      | Become your own agent (attach to `propertyIds`) |
| DELETE | `/api/landlord/self-agent`      | Stop being your own agent (`mode`: `restore` \| `leave-empty`) |
| GET    | `/api/offers`                   | Landlord offers to agents           |
| GET    | `/api/offers/:id`               | Single offer                        |

## Data

- Server state lives in `server/data/db.json` (created automatically from seed data on first run).
- The frontend keeps a localStorage cache as a fast path; the API is the source of truth and all mutations sync to it.