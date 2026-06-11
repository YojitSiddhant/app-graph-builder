# App Graph Builder

An assignment-ready React + Vite + TypeScript app shell for exploring app graphs.

## Project Overview

This project provides a responsive application shell with:

- a fixed desktop left rail
- a top bar with global actions
- a ReactFlow canvas for service graphs
- a right-side service node inspector
- mock app and graph data driven by TanStack Query
- centralized UI state managed with Zustand

The implementation stays intentionally scoped to the assignment requirements. It does not include authentication, persistence, or a backend.

## Tech Stack

- React 19
- Vite
- TypeScript
- Tailwind CSS
- shadcn-style UI primitives
- `@xyflow/react`
- `@tanstack/react-query`
- Zustand
- `lucide-react`

## Setup

Install dependencies and run the app:

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` - start the Vite dev server
- `npm run build` - typecheck and build production assets
- `npm run preview` - preview the production build
- `npm run lint` - run ESLint
- `npm run typecheck` - run the TypeScript build

## Architecture

### Data Flow

- `src/mocks/api/*` provides in-memory async mock endpoints.
- `src/features/apps/hooks/use-apps.ts` fetches the app list with TanStack Query.
- `src/features/graph/hooks/use-graph.ts` fetches the selected app graph.
- `src/components/canvas/reactflow-canvas.tsx` owns local ReactFlow node and edge state.
- `src/components/inspector/*` renders the service node inspector and updates node data through the canvas bridge.

### State Ownership

- Zustand owns UI state only:
  - selected app id
  - selected node id
  - mobile drawer open state
  - active inspector tab
- TanStack Query owns server-like mock data and caching.
- ReactFlow local state owns node positions, edges, and inspector-edited node fields.
- No graph arrays, persistence state, or derived server data are stored in Zustand.

## Known Limitations

- Mock data is in-memory only.
- No persistence layer exists.
- Graph edits are local to the current session and are not saved.
- Error simulation is controlled by boolean toggles inside the mock API modules.

## Future Improvements

- Persist app and node edits to a backend
- Add node creation flows
- Add richer inspector sections for runtime and config details
- Expand the graph model with richer edge metadata
- Add automated browser tests for layout and inspector behavior

## Responsive Notes

### Supported Screen Sizes

- Mobile: `320px` to `767px`
- Tablet: `768px` to `1023px`
- Desktop: `1024px` and up

### Responsive Decisions

- Desktop keeps the left rail fixed, the canvas fluid, and the right panel visible.
- Tablet hides the desktop right panel so the canvas and graph remain usable; the app panel is available from the top bar drawer.
- Mobile uses the drawer for app browsing and inspection, with the canvas staying interactive behind it.
- The top bar compresses to icon-first actions on small screens so controls do not overflow.
- Inspector tabs wrap on narrow widths, and form controls use full-width layouts to avoid horizontal scroll.
