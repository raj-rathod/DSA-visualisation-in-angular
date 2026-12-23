# A2Z DSA Visualizer Lab

A focused, interactive workspace for learning data structures, algorithms, and reusable coding patterns. Browse the A2Z learning map, run a trace step by step, inspect operation metrics, and try your own inputs.

## Stack

- Angular 22.3 with standalone components, Signals, OnPush change detection, and zoneless change detection
- [`@raj-rathod/dsa-methods`](https://www.npmjs.com/package/@raj-rathod/dsa-methods) for A2Z runners and visualizer traces
- A local trace adapter for topics that are not exported by the package yet

## Run locally

Use Node.js `22.22.3+` (or `24.15.0+`) with npm:

```sh
npm install
npm start
```

Then open `http://localhost:4200`.

## Build

```sh
npm run build
```

The production build is written to `dist/dsa-visualisation/browser`.

## Studio controls

- **Space**: play or pause the trace
- **Left / Right arrows**: move one step backward or forward
- **Home**: reset the trace
- Use the scrubber and speed menu to navigate at your own pace.

The studio accepts a JSON object or comma-separated numeric values. Theme and chapter progress are stored in local storage.

## Learning content

The studio combines the A2Z and pattern catalogs from `@raj-rathod/dsa-methods` with locally generated traces for topics that do not yet expose a complete visualizer. Original data-structure and algorithm explanations are available in each topic's **Original learning guide** panel, and the overview links to the related projects from the original site.

Every topic has a detailed lesson at `/learn/:topic`, linked from its studio view. Lessons include a definition, mental model, walkthrough, sample input, applications, pitfalls, complexity, and any relevant original learning material.

Custom inputs are validated by visualizer type before a trace runs. Defaults are selected for each package runner (for example, graph adjacency lists, string search text, DP inputs, and sorting arrays) rather than reusing a generic array. Arrays are capped at 32 values, matrices at 16 × 16, graph inputs are checked against their representation, and expensive search/backtracking inputs have size limits.
