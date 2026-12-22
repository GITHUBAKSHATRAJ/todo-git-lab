import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { TodoManager, type Todo } from "../src/todo.js";

type TodoChanges = Partial<Omit<Todo, "id">>;

interface UpdateDeleteCapableManager {
  seed(items: Todo[]): void;
  dump(): Todo[];
  update(id: number, changes: TodoChanges): Todo;
  toggle(id: number): Todo;
  remove(id: number): boolean;
  removeCompleted(): number;
  markAllDone(): number;
  clearAll(): void;
}

const SAMPLE_TODOS: Todo[] = [
  { id: 1, title: "Task One", priority: "low", done: false },
  { id: 2, title: "Task Two", priority: "medium", done: true },
  { id: 3, title: "Task Three", priority: "high", done: false },
];

function createSeededManager(): UpdateDeleteCapableManager {
  const m = new TodoManager() as unknown as UpdateDeleteCapableManager;
  m.seed(SAMPLE_TODOS);
  return m;
}

describe("Person C: update, toggle & delete", () => {
  it("update modifies specified fields and returns updated todo", () => {
    const m = createSeededManager();
    const updated = m.update(1, { title: "Task One Edited", priority: "high" });
    assert.deepEqual(updated, {
      id: 1,
      title: "Task One Edited",
      priority: "high",
      done: false,
    });
  });

  it("update throws an error containing 'not found' for unknown id", () => {
    const m = createSeededManager();
    assert.throws(() => m.update(999, { done: true }), /not found/i);
  });

  it("toggle flips done from false to true and back", () => {
    const m = createSeededManager();
    const firstFlip = m.toggle(1);
    assert.equal(firstFlip.done, true);
    const secondFlip = m.toggle(1);
    assert.equal(secondFlip.done, false);
  });

  it("toggle throws an error containing 'not found' for unknown id", () => {
    const m = createSeededManager();
    assert.throws(() => m.toggle(404), /not found/i);
  });

  it("remove deletes an existing todo and returns true", () => {
    const m = createSeededManager();
    const removed = m.remove(2);
    assert.equal(removed, true);
    assert.deepEqual(
      m.dump().map((t) => t.id),
      [1, 3]
    );
  });

  it("remove returns false when id does not exist", () => {
    const m = createSeededManager();
    assert.equal(m.remove(999), false);
    assert.equal(m.dump().length, 3);
  });

  it("removeCompleted deletes only done todos and returns removed count", () => {
    const m = createSeededManager();
    const count = m.removeCompleted();
    assert.equal(count, 1);
    assert.deepEqual(
      m.dump().map((t) => t.id),
      [1, 3]
    );
  });

  it("markAllDone marks pending todos done and counts only newly marked ones", () => {
    const m = createSeededManager();
    const changedCount = m.markAllDone();
    assert.equal(changedCount, 2);
    assert.equal(
      m.dump().every((t) => t.done),
      true
    );
  });

  it("clearAll removes every todo", () => {
    const m = createSeededManager();
    m.clearAll();
    assert.deepEqual(m.dump(), []);
  });
});
