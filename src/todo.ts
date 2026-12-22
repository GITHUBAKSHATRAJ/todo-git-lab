// ===== 1. SHARED TYPES =====
export type Priority = "low" | "medium" | "high";

export interface Todo {
  id: number;
  title: string;
  done: boolean;
  priority: Priority;
  note?: string;
}

// ===== TYPES (B adds TodoFilter, C adds TodoUpdate below) =====

// ===== 2. PROGRESS TRACKER =====
export const FEATURES_DONE: string[] = ["starter", "add"];

// ===== 3. TODOMANAGER CLASS =====
export class TodoManager {
  private todos: Todo[] = [];
  private nextId = 1;

  /**
   * Loads ready-made todos for testing and demos without depending on add().
   */
  seed(items: Todo[]): void {
    this.todos = items.map((item) => ({ ...item }));
    const maxId = items.reduce((max, item) => Math.max(max, item.id), 0);
    this.nextId = maxId + 1;
  }

  /**
   * Returns a shallow copy of the current todo list for test inspection.
   */
  dump(): Todo[] {
    return this.todos.map((item) => ({ ...item }));
  }

  // ===== METHODS (A, B, and C insert methods below) =====

  /**
   * Adds a new todo item after trimming the title. Throws if the title is empty.
   */
  add(title: string, priority: Priority = "medium"): Todo {
    const trimmed = title.trim();
    if (!trimmed) {
      throw new Error("Title cannot be empty");
    }
    const todo: Todo = {
      id: this.nextId++,
      title: trimmed,
      done: false,
      priority,
    };
    this.todos.push(todo);
    return todo;
  }

  /**
   * Adds multiple todos from an array of titles, skipping blank entries.
   */
  addMany(titles: string[]): Todo[] {
    const created: Todo[] = [];
    for (const title of titles) {
      if (title.trim().length > 0) {
        created.push(this.add(title));
      }
    }
    return created;
  }

}
