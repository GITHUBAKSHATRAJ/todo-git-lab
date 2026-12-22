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
export const FEATURES_DONE: string[] = ["starter"];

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

}
