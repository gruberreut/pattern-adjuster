# Web app — Architecture

A web page that runs entirely in the browser. It's the only part of the application, so it leaves nothing to others.

Why something was chosen is in this part's `decisions/` folder.

## Structure

- `src/pattern/`: the calculations. Plain TypeScript that knows nothing about the screen. It holds `measureDistance.ts`, the distance between two points.
- `src/App.svelte`: the page. It shows the project's name.
- `src/main.ts`: puts the page into `index.html`.

`eslint.config.js` and `tsconfig.pattern.json` keep `src/pattern/` separate: the first rejects imports from outside the folder, and the second rejects the browser's features.

## Connections to other parts

None.

## How it works

The browser loads `index.html`, which runs `src/main.ts`, which shows `src/App.svelte`. Vite serves the files during development, and builds them into static files for publishing.
