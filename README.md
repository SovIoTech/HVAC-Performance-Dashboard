# HVAC Performance Monitoring Dashboard

A single pane web dashboard for an industrial HVAC plant. Pulls per submeter readings and per AHU temperature and humidity feeds, runs them through a small psychrometric model, and renders energy, coefficient of performance, month to date savings and deferred capex in one view.

Read `CASE_STUDY.pdf` first for the engineering write up. The rest of this README tells you where each piece of the code lives.

## What it solves

The project sits in facilities and energy management for industrial HVAC. The site operator was reading plant performance off three different vendor portals and a spreadsheet of submeter exports. There was no single view of real time energy per submeter, coefficient of performance trended against design spec, month to date savings against the pre retrofit baseline, or which capex items had been deferred because the existing kit is still inside operating spec. Repair versus replace decisions were being made on monthly invoices, not on actual performance. The dashboard replaces all of that with one URL the operator can open on a phone or in the control room.

## Folders

| Folder | What it is |
|---|---|
| `src/` | The React app. Charts, calculators, data layer. Each chart is a small component that takes already normalised readings and renders a fixed widget. |
| `public/` | Static assets served as is by Vite. |
| `docs/` | Screenshots and operator facing notes. |

## State

Deployed on Vercel. Frontend only, no backend. The live data adaptor reads JSON from the operator's existing nightly export on a network share, the mock data layer feeds the same charts for the offline demo. Login and route guards are wired through `react-router-dom`.

## Build sketch

Run `npm install` and then `npm run dev` from the project root. For a production build run `npm run build` and serve the `dist/` folder. The Vercel deploy is driven by `vercel.json`.
