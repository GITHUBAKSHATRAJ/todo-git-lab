import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { TodoManager, type Priority, type Todo } from "../src/todo.js";

interface AddCapableManager {
  add(title: string, priority?: Priority): Todo;
  addMany(titles: string[]): Todo[];
  dump(): Todo[];
}

function createManager(): AddCapableManager {
  return new TodoManager() as unknown as AddCapableManager;
}

describe("Person A: add & addMany", () => {
  it("adds a todo with default medium priority and done=false", () => {
    const m = createManager();
    const item = m.add("Write docs");
    assert.deepEqual(item, {
      id: 1,
      title: "Write docs",
      priority: "medium",
      done: false,
    });
  });

  it("adds a todo with an explicit priority", () => {
    const m = createManager();
    const item = m.add("Fix build", "high");
    assert.equal(item.priority, "high");
    assert.equal(item.done, false);
  });

  it("trims leading and trailing whitespace from title", () => {
    const m = createManager();
    const item = m.add("   Clean room   ");
    assert.equal(item.title, "Clean room");
  });

  it("assigns auto-incrementing ids across multiple adds", () => {
    const m = createManager();
    const first = m.add("First");
    const second = m.add("Second", "low");
    assert.equal(first.id, 1);
    assert.equal(second.id, 2);
    assert.equal(m.dump().length, 2);
  });

  it("throws an error matching /empty/i when title is empty", () => {
    const m = createManager();
    assert.throws(() => m.add(""), /empty/i);
  });

  it("throws an error matching /empty/i when title is only whitespace", () => {
    const m = createManager();
    assert.throws(() => m.add("   \t\n  "), /empty/i);
  });

  it("addMany adds multiple titles in order and returns created todos", () => {
    const m = createManager();
    const created = m.addMany(["Task 1", "Task 2", "Task 3"]);
    assert.equal(created.length, 3);
    assert.deepEqual(
      created.map((t) => t.title),
      ["Task 1", "Task 2", "Task 3"]
    );
    assert.equal(m.dump().length, 3);
  });

  it("addMany skips blank and whitespace-only titles", () => {
    const m = createManager();
    const created = m.addMany(["Alpha", "", "   ", "Beta"]);
    assert.equal(created.length, 2);
    assert.deepEqual(
      created.map((t) => t.title),
      ["Alpha", "Beta"]
    );
  });

  it("addMany returns an empty array when given no valid titles", () => {
    const m = createManager();
    const created = m.addMany(["", "  "]);
    assert.deepEqual(created, []);
    assert.equal(m.dump().length, 0);
  });
});
