# PatternAdjuster

Changes a sewing pattern to fit a person's measurements, and corrects all the affected pieces together so they still fit each other. It's for people who sew with patterns as a hobby.

The first version is being built. It will change the shoulder width of a basic bodice block, show the original and adjusted pieces, and export them to PDF. The longer-term ideas are in [`documentation/LONG_TERM_PLAN.md`](documentation/LONG_TERM_PLAN.md).

## Set up a new clone

You need Node 26, npm, Git and [gitleaks](https://github.com/gitleaks/gitleaks).

```bash
scripts/setup.sh   # turns on the git hooks
npm ci             # installs the packages of every part
```

## Run the web app

```bash
npm run dev --workspace apps/web
```

Open the address it prints, usually http://localhost:5173. Stop it with Ctrl+C.

## Check a change

```bash
apps/web/check-all.sh   # formatting, linting, types, tests and build
```

## Work on the project

- [`AGENTS.md`](AGENTS.md): the rules for AI coding agents, and where things are
- [`tasks/README.md`](tasks/README.md): how tasks are tracked, and what comes next
