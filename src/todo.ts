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

export type TodoUpdate = Partial<Omit<Todo, "id">>;

// ===== 2. PROGRESS TRACKER =====
export const FEATURES_DONE: string[] = ["starter", "update-delete"];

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

  update(id: number, changes: TodoUpdate): Todo {
    const todo = this.todos.find((t) => t.id === id);

    if (!todo) {
      throw new Error("Todo not found");
    }

    Object.assign(todo, changes);
    return { ...todo };
  }

  toggle(id: number): Todo {
    const todo = this.todos.find((t) => t.id === id);

    if (!todo) {
      throw new Error("Todo not found");
    }

    todo.done = !todo.done;
    return { ...todo };
  }

  remove(id: number): boolean {
    const index = this.todos.findIndex((t) => t.id === id);

    if (index === -1) {
      return false;
    }

    this.todos.splice(index, 1);
    return true;
  }

  removeCompleted(): number {
    const oldLength = this.todos.length;

    this.todos = this.todos.filter((t) => !t.done);

    return oldLength - this.todos.length;
  }

  markAllDone(): number {
    let count = 0;

    for (const todo of this.todos) {
      if (!todo.done) {
        todo.done = true;
        count++;
      }
    }

    return count;
  }

  clearAll(): void {
    this.todos = [];
  }
}