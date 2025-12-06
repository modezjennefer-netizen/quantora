# Quantora — Fee-Aware Routing SDK 🔮

Quantora is a small, framework-style SDK that helps you find the **best swap route** across multiple venues, taking into account:

- trading fees
- price impact
- per-venue behavior
- your own routing preferences

You integrate one SDK — you get a **single interface** to compare venues like Jupiter, Orca, Raydium, Meteora and pick the route where the user **receives the most** after all costs.

---

## Features

- 🔗 **Multiple venues**: Jupiter, Orca, Raydium, Meteora-style connectors
- 🧮 **Fee-aware**: works with human amounts (`amountUi`) and returns normalized results
- ⚙️ **Pluggable connectors**: you can add or remove connectors easily
- 🧱 **Simple core API**: `scanVenues`, `getBestRoute`
- 📦 **ESM-first**: native ES modules (`"type": "module"`)
- 🧪 **Tests & examples**: basic test coverage + ready-to-run Node examples

---

## Installation

```bash
npm install quantora
# or
yarn add quantora
# or
pnpm add quantora
