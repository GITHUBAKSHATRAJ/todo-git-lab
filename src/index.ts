import { FEATURES_DONE, TodoManager } from "./todo.js";

const manager = new TodoManager();

console.log("Features done:", FEATURES_DONE);

// ===== DEMO (A, B, and C append demo lines below) =====

// Person C: Update and Delete Demo

manager.seed([
  { id: 1, title: "Task One", priority: "low", done: false },
  { id: 2, title: "Task Two", priority: "medium", done: true },
  { id: 3, title: "Task Three", priority: "high", done: false }
]);

console.log("Initial tasks:", manager.dump());

console.log("Updated:", manager.update(1, {
  title: "Task One Edited",
  priority: "high"
}));

console.log("Toggled:", manager.toggle(1));

console.log("Removed:", manager.remove(2));

console.log("Completed tasks removed:", manager.removeCompleted());

console.log("Tasks marked done:", manager.markAllDone());

manager.clearAll();

console.log("Final tasks:", manager.dump());