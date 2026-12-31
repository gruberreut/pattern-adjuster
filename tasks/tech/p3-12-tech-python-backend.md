## 12. Add a Python backend when the calculations need it (`python-backend`)

Python has stronger libraries for geometry and image recognition. Decision record 0015 says to consider it once the calculations are complex enough.

- [ ] Name the calculation that needs it, and confirm the move with the user
- [ ] Add the part with `/project-setup add a Python backend`
- [ ] `apps/web/guidelines/COMPONENTS.md` gets a section "Server data" with these rules:
  - Server data has one home outside the components, which loads, caches and changes it. Only pages and containers use that home, and only it calls the server.
  - Server data, or the state of a request, is never copied into a component's `$state`.
  - For each kind of data, decide when it's out of date, and what people see while it's refreshed.
  - After a change, the server's answer is the truth, and only what the change affects is refreshed.
  - An error that people can fix is shown where they acted. Any other error is handled in one shared place, which offers to try again.
  - A loading state is shown only when there's nothing to show yet.

**Verified by:** the web app gets that calculation's result from the backend.
