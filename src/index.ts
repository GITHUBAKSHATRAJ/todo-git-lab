import { FEATURES_DONE, TodoManager } from "./todo.js";

const manager = new TodoManager();

console.log("Features done:", FEATURES_DONE);

// ===== DEMO (A, B, and C append demo lines below) =====
const first = manager.add("Set up Git branch", "high");
const bulk = manager.addMany(["Implement add()", "Implement addMany()"]);
console.log("Person A added:", [first, ...bulk]);
