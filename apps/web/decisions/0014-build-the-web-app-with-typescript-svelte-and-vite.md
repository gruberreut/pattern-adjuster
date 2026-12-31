# 0014. Build the web app with TypeScript, Svelte and Vite

Status: Accepted

Date: 2026-12-31

Enforced by: nothing

**Summary:** The app is an interactive drawing tool that runs in the browser, so it uses TypeScript, Svelte 5 and Vite, without a server.

## Context

The MVP shows pattern pieces that change as the user edits a measurement. Later it may become a pattern editor with a library, a 3D view and a projector mode. It needs no server yet. The user also wants to learn a new framework.

## Decision

- TypeScript for everything, including the calculations.
- Svelte 5 for the display, built with Vite. No SvelteKit, because there's one page and no server.

## Consequences

- One language and one part, with nothing to host but static files.
- Svelte does little work per update, writes SVG directly, and works easily with drawing and 3D libraries.
- Svelte has fewer ready-made components than React or Vue, so more of the ordinary interface is built here.
- Reconsider SvelteKit when the app needs several pages or a server.

## Alternatives rejected

- **JavaScript:** no type checks, which help in geometry code.
- **Python for the calculations:** needs a server. When to reconsider it is in the record on keeping the calculations separate.
- **React:** heavier, with more work per update.
- **Vue 3:** a larger ecosystem and more ready-made components, but no advantage for the drawing.
