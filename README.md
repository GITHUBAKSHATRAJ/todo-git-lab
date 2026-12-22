# Todo App Team Lab (`todo-git-lab`)

A collaborative TypeScript + Git workflow lab for a 4-person team (**Akshat**, **Pavan**, **Saurabh**, **Vidhi**).

## Tech Stack
- **TypeScript** (`tsc --noEmit --strict`)
- **tsx** (TypeScript runner)
- **Node.js 20+ built-in test runner** (`node:test` + `node:assert/strict`) — 28 total tests

## Scripts
- `npm start` — Run `src/index.ts`
- `npm run check` — Strict TypeScript type-check
- `npm test` — Run all 28 tests
- `npm run test:a` — Run Person A tests (9 tests)
- `npm run test:b` — Run Person B tests (10 tests)
- `npm run test:c` — Run Person C tests (9 tests)

## Team Roles
- **Akshat (Person D — Merge Boss & Repo Lead)** on `main`
- **Pavan (Person A — Add & Bulk Add)** on `feature/add-items`
- **Saurabh (Person B — Get & Filter)** on `feature/get-filter`
- **Vidhi (Person C — Update & Delete)** on `feature/update-delete`

See [TEAM_INSTRUCTIONS.md](./TEAM_INSTRUCTIONS.md) for the complete step-by-step Git & implementation guide.
