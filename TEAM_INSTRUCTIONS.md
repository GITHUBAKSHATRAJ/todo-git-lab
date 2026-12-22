# Team Instructions — Todo App Git Lab

## Team Roster & Branches
| Team Member | Role | Branch | Feature Scope | Tests |
|---|---|---|---|---|
| **Akshat** | Person D — Merge Boss & Repo Lead | `main` | Repo setup, PR reviews, merge order (`A -> B -> C`), conflict resolution, `v1.0.0` tag | `npm test` (28 tests) |
| **Pavan** | Person A — Add & Bulk Add | `feature/add-items` | `add()`, `addMany()`, `FEATURES_DONE`, `src/index.ts` demo | `npm run test:a` (9 tests) |
| **Saurabh** | Person B — Get & Filter | `feature/get-filter` | `TodoFilter`, `getAll()`, `getById()`, `filter()`, `FEATURES_DONE`, `src/index.ts` demo | `npm run test:b` (10 tests) |
| **Vidhi** | Person C — Update & Delete | `feature/update-delete` | `TodoUpdate`, `update()`, `toggle()`, `remove()`, `removeCompleted()`, `markAllDone()`, `clearAll()`, `FEATURES_DONE`, `src/index.ts` demo | `npm run test:c` (9 tests) |

---

## Golden Rules
1. **Never push directly to `main`** (Akshat controls `main` merges).
2. **All 3 developers branch from the same starter `main` commit** and **do NOT pull from `main` during Phase 2** (this preserves the intentional merge-conflict exercise).
3. **Do NOT delete the marker comments** (`// ===== TYPES =====`, `// ===== METHODS =====`, `// ===== DEMO =====`).
4. **Always run `npm run check` and your test script** before pushing and opening a PR.

---

## Phase 1: Akshat (Person D — Repo Lead) Setup
1. Create a GitHub repository named `todo-git-lab` (empty, no README/gitignore since starter already has them).
2. Push this starter project to `main`:
   ```powershell
   git remote add origin https://github.com/<your-username>/todo-git-lab.git
   git push -u origin main
   ```
3. In GitHub **Settings -> Collaborators**, invite **Pavan**, **Saurabh**, and **Vidhi** with **Write** access.
4. Share the repo URL with the team.

---

## Phase 2: Parallel Feature Development (Pavan, Saurabh, Vidhi)

### Pavan (Person A — `feature/add-items`)
1. Clone & branch:
   ```powershell
   git clone https://github.com/<akshat-username>/todo-git-lab.git
   cd todo-git-lab
   npm install
   git checkout -b feature/add-items
   ```
2. In `src/todo.ts`:
   - Update `FEATURES_DONE` to `["starter", "add"]`.
   - Under `// ===== METHODS =====`, implement:
     - `add(title: string, priority: Priority = "medium"): Todo` — trim `title`; if empty throw `new Error("Title cannot be empty")`; assign `id: this.nextId++`, `done: false`; push to `this.todos` and return it.
     - `addMany(titles: string[]): Todo[]` — call `this.add(t)` for each non-blank title, skipping empty/whitespace-only strings.
3. In `src/index.ts` under `// ===== DEMO =====`, add a short demo calling `add()` and `addMany()`.
4. Verify & push:
   ```powershell
   npm run check
   npm run test:a
   git add src/todo.ts src/index.ts
   git commit -m "feat(add): implement add and addMany"
   git push -u origin feature/add-items
   ```
5. Open a Pull Request into `main` on GitHub.

### Saurabh (Person B — `feature/get-filter`)
1. Clone & branch:
   ```powershell
   git clone https://github.com/<akshat-username>/todo-git-lab.git
   cd todo-git-lab
   npm install
   git checkout -b feature/get-filter
   ```
2. In `src/todo.ts`:
   - Under `// ===== TYPES =====`, export:
     ```ts
     export interface TodoFilter {
       done?: boolean;
       priority?: Priority;
       search?: string;
     }
     ```
   - Update `FEATURES_DONE` to `["starter", "filter"]`.
   - Under `// ===== METHODS =====`, implement:
     - `getAll(): Todo[]` — return `[...this.todos]` (shallow copy).
     - `getById(id: number): Todo | undefined`
     - `filter(options: TodoFilter = {}): Todo[]` — match `done` (exact), `priority` (exact), `search` (case-insensitive `includes`), combined with AND.
3. In `src/index.ts` under `// ===== DEMO =====`, seed sample todos and demonstrate `getAll()`, `getById()`, and `filter()`.
4. Verify & push:
   ```powershell
   npm run check
   npm run test:b
   git add src/todo.ts src/index.ts
   git commit -m "feat(filter): implement getAll, getById, and filter"
   git push -u origin feature/get-filter
   ```
5. Open a Pull Request into `main` on GitHub.

### Vidhi (Person C — `feature/update-delete`)
1. Clone & branch:
   ```powershell
   git clone https://github.com/<akshat-username>/todo-git-lab.git
   cd todo-git-lab
   npm install
   git checkout -b feature/update-delete
   ```
2. In `src/todo.ts`:
   - Under `// ===== TYPES =====`, export:
     ```ts
     export type TodoUpdate = Partial<Omit<Todo, "id">>;
     ```
   - Update `FEATURES_DONE` to `["starter", "update-delete"]`.
   - Under `// ===== METHODS =====`, implement:
     - `update(id: number, changes: TodoUpdate): Todo` — throw `new Error(\`Todo ${id} not found\`)` if missing.
     - `toggle(id: number): Todo` — flip `done`; throw `"not found"` error if missing.
     - `remove(id: number): boolean`
     - `removeCompleted(): number`
     - `markAllDone(): number` — count only items that changed from `false` to `true`.
     - `clearAll(): void`
3. In `src/index.ts` under `// ===== DEMO =====`, seed sample todos and demonstrate `update()`, `toggle()`, and `removeCompleted()`.
4. Verify & push:
   ```powershell
   npm run check
   npm run test:c
   git add src/todo.ts src/index.ts
   git commit -m "feat(update-delete): implement update, toggle, and delete operations"
   git push -u origin feature/update-delete
   ```
5. Open a Pull Request into `main` on GitHub.

---

## Phase 3: Akshat (Person D) Merge & Release Workflow
Merge PRs strictly in order **A -> B -> C**:
1. **Merge Pavan's PR (`feature/add-items`)** first (clean fast/merge).
2. **Merge Saurabh's PR (`feature/get-filter`)** second:
   - Pull latest `main`, merge `origin/feature/get-filter`, resolve conflicts in `src/todo.ts` (`FEATURES_DONE` -> `["starter", "add", "filter"]`, keep both method blocks) and `src/index.ts` (keep both demos).
   - Run `npm run check`, `npm run test:a`, `npm run test:b`, commit, and push `main`.
3. **Merge Vidhi's PR (`feature/update-delete`)** third:
   - Merge `origin/feature/update-delete`, resolve conflicts in `src/todo.ts` (`TYPES`, `FEATURES_DONE` -> `["starter", "add", "filter", "update-delete"]`, keep all methods) and `src/index.ts`.
   - Tidy `src/index.ts` into one clean end-to-end demo.
4. **Final verification & release tag**:
   ```powershell
   npm run check
   npm test
   npm start
   git add .
   git commit -m "chore: tidy final demo and verify all 28 tests"
   git tag -a v1.0.0 -m "Release v1.0.0"
   git push origin main --tags
   ```
