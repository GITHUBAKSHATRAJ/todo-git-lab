import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { TodoManager, type Priority, type Todo } from "../src/todo.js";

interface FilterOptions {
  done?: boolean;
  priority?: Priority;
  search?: string;
}

interface FilterCapableManager {
  seed(items: Todo[]): void;
  getAll(): Todo[];
  getById(id: number): Todo | undefined;
  filter(options?: FilterOptions): Todo[];
}

const SAMPLE_TODOS: Todo[] = [
  { id: 1, title: "Buy milk", priority: "low", done: false },
  { id: 2, title: "Deploy API", priority: "high", done: true },
  { id: 3, title: "Write unit tests", priority: "high", done: false },
  { id: 4, title: "Buy coffee beans", priority: "medium", done: true },
];

function createSeededManager(): FilterCapableManager {
  const m = new TodoManager() as unknown as FilterCapableManager;
  m.seed(SAMPLE_TODOS);
  return m;
}

describe("Person B: getAll, getById & filter", () => {
  it("getAll returns all todos", () => {
    const m = createSeededManager();
    const all = m.getAll();
    assert.equal(all.length, 4);
    assert.deepEqual(all, SAMPLE_TODOS);
  });

  it("getAll returns a shallow copy so external push does not mutate internal state", () => {
    const m = createSeededManager();
    const copy = m.getAll();
    copy.push({ id: 99, title: "Injected", priority: "low", done: false });
    assert.equal(m.getAll().length, 4);
  });

  it("getById returns the matching todo when present", () => {
    const m = createSeededManager();
    const found = m.getById(3);
    assert.deepEqual(found, SAMPLE_TODOS[2]);
  });

  it("getById returns undefined when id does not exist", () => {
    const m = createSeededManager();
    assert.equal(m.getById(999), undefined);
  });

  it("filter with no arguments returns all todos", () => {
    const m = createSeededManager();
    assert.equal(m.filter().length, 4);
    assert.equal(m.filter({}).length, 4);
  });

  it("filter by done status returns exact matches", () => {
    const m = createSeededManager();
    const doneItems = m.filter({ done: true });
    assert.deepEqual(
      doneItems.map((t) => t.id),
      [2, 4]
    );
  });

  it("filter by priority returns exact matches", () => {
    const m = createSeededManager();
    const highItems = m.filter({ priority: "high" });
    assert.deepEqual(
      highItems.map((t) => t.id),
      [2, 3]
    );
  });

  it("filter by search is case-insensitive substring match", () => {
    const m = createSeededManager();
    const buyItems = m.filter({ search: "BUY" });
    assert.deepEqual(
      buyItems.map((t) => t.id),
      [1, 4]
    );
  });

  it("filter combines done, priority, and search with AND", () => {
    const m = createSeededManager();
    const matched = m.filter({ done: false, priority: "high", search: "unit" });
    assert.deepEqual(
      matched.map((t) => t.id),
      [3]
    );
  });

  it("filter returns an empty array when nothing matches", () => {
    const m = createSeededManager();
    const matched = m.filter({ priority: "low", done: true });
    assert.deepEqual(matched, []);
  });
});
