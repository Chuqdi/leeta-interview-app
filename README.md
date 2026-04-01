# Orders App — React Native Expo

A mobile application for managing gas delivery orders. Built with React Native, Expo, Redux Toolkit, and TypeScript.

> ⚠️ **This app requires the Node.js Express API to be running locally before launching. Without it, no orders will load and all actions will fail.**

---

## Table of Contents

- [Prerequisites](#prerequisites)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Architecture Decisions](#architecture-decisions)
- [Trade-offs Made](#trade-offs-made)
- [What I Would Improve With More Time](#what-i-would-improve-with-more-time)
- [How to Run Tests](#how-to-run-tests)
- [Test Suites](#test-suites)
- [Tech Stack](#tech-stack)

---

## Prerequisites

- Node.js v18+
- npm
- Expo CLI — `npm install -g expo-cli`
- iOS Simulator / Android Emulator or the Expo Go app on your physical device

---

## Setup Instructions

### Step 1 — Start the Express API ⚠️

**The app will not function without this step.** All order data, status updates, and filtering are powered by a local Node.js Express API. It must be running before you launch the mobile app.

```bash
cd orders-api
npm install
npm run dev
```

The API runs at `http://localhost:3000`. Confirm it is working by visiting `http://localhost:3000/orders` in your browser — you should see a JSON array of orders.

See the [API README](../orders-api/README.md) for full endpoint documentation.

> **Physical device / Android emulator note:**
> `localhost` does not resolve correctly on physical devices or Android emulators.
> Update `BASE_URL` in `src/config/axiosInstance.ts` before running:
>
> ```ts
> // Physical device — use your machine's local network IP
> const BASE_URL = "http://192.168.x.x:3000/";
>
> // Android emulator
> const BASE_URL = "http://10.0.2.2:3000/";
>
> // iOS simulator — localhost works fine
> const BASE_URL = "http://localhost:3000/";
> ```
>
> To find your local IP on Mac: `ipconfig getifaddr en0`
> On Windows: `ipconfig` → look for IPv4 Address

### Step 2 — Install app dependencies

```bash
npm install
```

### Step 3 — Start the app

```bash
npx expo start
```

Then press:

- `i` — iOS simulator
- `a` — Android emulator
- Scan the QR code with Expo Go on your physical device

---

## Architecture Decisions

### File-based routing with Expo Router

Expo Router was chosen over React Navigation for its file-system-based routing, which mirrors the familiar Next.js convention. Tab groups are wrapped in parentheses (`(order-details)`, `(insight)`, `(profile)`) to keep route segments clean while grouping related screens.

### Redux Toolkit + redux-persist for state management

Redux Toolkit was chosen over local component state or React Query because orders data is shared across multiple screens and components. `redux-persist` with `AsyncStorage` gives free offline persistence — the orders list is available instantly on app restart without waiting for a network fetch.

### Services / Hooks separation

API calls live in `src/services/` as plain async functions with no React dependency. Custom hooks in `src/hooks/` wrap those service functions and connect them to Redux dispatch. This means services are independently testable with a mocked axios instance, hooks can be swapped without touching service logic, and components stay lean — they call hooks and render, nothing else.

### `commonStyles` + centralised colors

A single `commonStyles` object and `colors` file act as a design token system. This avoids scattered hardcoded values, makes global style changes a one-line update, and keeps component files focused on structure rather than styling.

### Flat `FlatList` architecture

The outer `ScrollView` was removed and all content — page header, earnings breakdown, filter tabs — is passed into `FlatList`'s `ListHeaderComponent`. This avoids the `VirtualizedList nested inside ScrollView` warning, ensures correct windowing behaviour, and keeps pull-to-refresh working correctly across the full screen.

---

## Trade-offs Made

### In-memory API data

The Express API stores orders in a plain array in memory. This was chosen for simplicity and speed of setup, but means all data resets on every server restart. A real implementation would use a database with a proper ORM.

### No authentication

The app has no login screen or token-based auth. All API endpoints are open. This was a deliberate scope decision to focus on the order management features.

### Static earnings and insights data

The earnings breakdown and insights chart are hardcoded. They do not reflect real aggregated data from the API.

### No pagination

The orders list fetches all records in a single request. For a large dataset this would be a performance problem. Cursor-based or page-based pagination would be needed in production.

### Limited error states in UI

Errors from the API are surfaced via toast notifications but the UI does not have dedicated empty or error states with retry actions beyond pull-to-refresh.

---

## What I Would Improve With More Time

### Authentication

Add a proper login/signup flow with JWT tokens. The token would be stored securely in `expo-secure-store`, attached to every request via the Axios request interceptor, and a 401 response would redirect the user back to the login screen and clear persisted state.

### Dynamic insights chart

The line chart on the Insights screen is currently static. With more time I would connect it to real aggregated data from the API — grouping orders by day, week, or month and plotting earnings over time so the chart reflects actual business performance.

### Profile screen

The Profile screen is a placeholder. A full implementation would include the rider's name, profile photo, contact details, total deliveries, and earnings summary — all fetched from a `/profile` endpoint on the API.

### "Update Gas Price" functionality

The Update Gas Price button on the earnings breakdown is currently non-functional. I would add a bottom sheet modal with a price input, call a `PATCH /settings/gas-price` endpoint, and reflect the updated price immediately across the earnings breakdown and all order cards.

### Pagination on the orders list

Replace the single bulk fetch with paginated loading — fetching the first 20 orders on mount and appending more as the user scrolls to the bottom via `FlatList`'s `onEndReached`.

### Database-backed API

Replace the in-memory array with a proper database (PostgreSQL or MongoDB) so data persists across server restarts and supports multiple concurrent users.

### More test coverage

Expand tests to cover the service layer with mocked axios, component rendering with different order statuses, and hook behaviour using `renderHook` from `@testing-library/react-native`.

---

## How to Run Tests

### Install test dependencies

```bash
npm install --save-dev jest jest-expo @testing-library/react-native @testing-library/jest-native babel-jest @types/jest --legacy-peer-deps
```

### Configure Jest

Add to `package.json`:

```json
"scripts": {
  "test": "jest"
},
"jest": {
  "preset": "jest-expo",
  "setupFilesAfterFramework": ["@testing-library/jest-native/extend-expect"],
  "transformIgnorePatterns": [
    "node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg|@reduxjs/toolkit|redux|immer)"
  ],
  "transform": {
    "^.+\\.[jt]sx?$": "babel-jest"
  },
  "moduleNameMapper": {
    "^@/(.*)$": "<rootDir>/$1"
  }
}
```

### Run all tests

```bash
npx jest
```

### Run a specific test file

```bash
npx jest src/test/formats.test.ts
npx jest src/test/ordersSlice.test.ts
```

### Run with coverage report

```bash
npx jest --coverage
```

### Clear cache and rerun

```bash
npx jest --clearCache && npx jest
```

---

## Test Suites

### `formats.test.ts`

Tests the two utility functions — `formatPrice` and `timeAgo`.

**`formatPrice`** — 6 tests

| Test                | Description                                  |
| ------------------- | -------------------------------------------- |
| Whole number NGN    | `formatPrice(1200)` → `"₦1,200.00"`          |
| Decimal NGN         | `formatPrice(99.9)` → `"₦99.90"`             |
| USD currency        | `formatPrice(5000, "USD")` → `"US$5,000.00"` |
| GBP currency        | `formatPrice(5000, "GBP")` → `"£5,000.00"`   |
| Zero value          | `formatPrice(0)` → `"₦0.00"`                 |
| Thousand separators | `formatPrice(1000000)` → `"₦1,000,000.00"`   |

**`timeAgo`** — 8 tests

Time is frozen at `2026-03-31T10:00:00Z` using `jest.useFakeTimers()` so results are deterministic regardless of when the tests run.

| Test            | Input          | Expected         |
| --------------- | -------------- | ---------------- |
| Very recent     | `09:59:55Z`    | `"just now"`     |
| Minutes ago     | `09:58:00Z`    | `"2 mins ago"`   |
| Singular minute | `09:59:00Z`    | `"1 min ago"`    |
| Hours ago       | `08:00:00Z`    | `"2 hours ago"`  |
| Days ago        | previous day   | `"1 day ago"`    |
| Months ago      | 3 months prior | `"2 months ago"` |
| Years ago       | 2 years prior  | `"2 years ago"`  |
| Invalid date    | `"not-a-date"` | `"Invalid date"` |

---

### `ordersSlice.test.ts`

Tests every reducer action in the Redux `ordersSlice` in isolation — no store or React needed, just the reducer function called directly with mock state.

**Initial state** — 1 test

| Test                  | Description                                                                                               |
| --------------------- | --------------------------------------------------------------------------------------------------------- |
| Returns initial state | Confirms the reducer returns `{ orders: [], filteredOrders: [], activeFilter: null }` for unknown actions |

**`setOrders`** — 1 test

| Test                 | Description                                                                     |
| -------------------- | ------------------------------------------------------------------------------- |
| Sets orders in state | Dispatching `setOrders([order1, order2])` populates `state.orders` with 2 items |

**`setFilteredOrders`** — 1 test

| Test                 | Description                                                               |
| -------------------- | ------------------------------------------------------------------------- |
| Sets filtered orders | Dispatching `setFilteredOrders([order])` populates `state.filteredOrders` |

**`setActiveFilter`** — 2 tests

| Test                 | Description                                                           |
| -------------------- | --------------------------------------------------------------------- |
| Sets active filter   | `setActiveFilter("pending")` sets `state.activeFilter` to `"pending"` |
| Clears active filter | `setActiveFilter(null)` resets `state.activeFilter` to `null`         |

**`updateOrder`** — 3 tests

| Test                              | Description                                                |
| --------------------------------- | ---------------------------------------------------------- |
| Updates in `orders` array         | Finds order by id and updates it in `state.orders`         |
| Updates in `filteredOrders` array | Finds order by id and updates it in `state.filteredOrders` |
| No mutation if id not found       | Does not change state if the order id doesn't exist        |

**`clearOrders`** — 1 test

| Test             | Description                                                                             |
| ---------------- | --------------------------------------------------------------------------------------- |
| Resets all state | `clearOrders()` resets `orders`, `filteredOrders`, and `activeFilter` to initial values |

---

## Tech Stack

| Library                          | Purpose                  |
| -------------------------------- | ------------------------ |
| React Native + Expo              | Mobile framework         |
| Expo Router                      | File-based navigation    |
| Redux Toolkit                    | State management         |
| Redux Persist + AsyncStorage     | Persistent local storage |
| Axios                            | HTTP client              |
| react-native-toast-notifications | Toast messages           |
| @gorhom/bottom-sheet             | Bottom sheet modals      |
| Jest + jest-expo                 | Testing framework        |
| TypeScript                       | Type safety              |
