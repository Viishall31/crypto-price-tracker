# Crypto Price Tracker 📈

A React + Redux Toolkit dashboard for exploring how cryptocurrency market tables can update in real time **using simulated price changes**. It showcases a responsive table, Redux-managed asset data, and periodic UI updates—without needing an exchange API key.

> **Data disclosure:** Prices are seeded locally and updated by a timer. They are **not live exchange quotes**, financial advice, or a production trading feed.

## Quick start

Requirements: Node.js and npm.

```bash
git clone https://github.com/Viishall31/crypto-price-tracker.git
cd crypto-price-tracker
npm install
npm start
```

Open **http://localhost:3000** if the development server does not open a browser automatically. The dashboard renders an asset table; prices then update through the local simulator. These commands reflect the repository scripts; execution has not been independently verified for this documentation change.

## Features

- Cryptocurrency asset table with names, logos, symbols, and simulated prices.
- Percentage changes across 1-hour, 24-hour, and 7-day columns.
- Market cap, volume, circulating supply, and maximum supply columns.
- Static 7-day mini-chart images associated with each asset.
- React Redux state management with Redux Toolkit.
- Periodic price updates dispatched by `startPriceSimulation` (an interval selected at startup, approximately 1–2 seconds).

## Stack

React 18 · JavaScript · Redux Toolkit · React Redux · Tailwind CSS 3 · Create React App (`react-scripts`).

## How it works

```mermaid
flowchart LR
    TIMER[Local timer] --> SIM[priceSimulator.js]
    SIM -->|dispatch updatePrices| REDUX[Redux crypto slice]
    REDUX --> TABLE[CryptoTable component]
    TABLE --> UI[Market table in browser]
```

The React `App` starts the simulator when mounted and cleans up the interval when unmounted. `CryptoTable` reads asset data from `state.crypto.assets` and formats its values for display.

## Project layout

```text
src/
├── App.js                       # Top-level app and simulation lifecycle
├── components/
│   └── CryptoTable.jsx          # Asset table
├── features/
│   └── crypto/
│       └── cryptoSlice.js       # Redux state and price updates
├── services/
│   └── priceSimulator.js        # Timer-driven dispatch
├── store.js                     # Redux store
└── __tests__/                   # Test files
```

## Build and test

```bash
npm run build
npm test
```

The build script first compiles Tailwind CSS into `public/dist/output.css`, then runs the Create React App production build. The test script invokes `react-scripts test --watchAll=false`. Passing tests and build output have **not** been independently verified here.

## Limits and future improvements

- The prices are **simulated**, not sourced from a WebSocket server or exchange.
- The 7-day chart is a static asset, not a live computed price history.
- There is no trading, wallet connection, or payment functionality.
- Potential next steps: selectable assets, sortable table columns, accessibility enhancements, and an optional verified market-data integration with appropriate attribution and rate limiting.

## Author

Built by [Vishal Singh](https://github.com/Viishall31) as a frontend and Redux state-management project.
