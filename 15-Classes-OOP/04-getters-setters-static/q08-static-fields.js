/* =============================================================
   15-Classes-OOP / 04-getters-setters-static / Q08
   ============================================================= */

// ---- QUESTION ----
// What is a static field and how is it different from an instance field?

// ---- EXPLANATION ----
// A static field is declared with `static` in the class body and lives on the
// class itself, so there is exactly one copy shared by the whole class.
// An instance field, by contrast, is set up per object (usually in the
// constructor) and every instance gets its own separate copy.
// The trap is reading a static field through an instance without realizing it
// -> it still resolves, but changing it from the class name and from an
// instance both affect the same single value.

// ---- CODE ----
class AppConfig {
  static appName = "TaskTracker";
  static maxUsers = 100;
}

console.log("static field via class name:", AppConfig.appName);
console.log("static maxUsers:", AppConfig.maxUsers);

AppConfig.maxUsers = 200;
console.log("static field after change:", AppConfig.maxUsers);

class Task {
  constructor(title) {
    this.title = title;
  }
}
const firstTask = new Task("write docs");
const secondTask = new Task("review PR");
console.log("instance fields are independent:", firstTask.title, "vs", secondTask.title);

// ---- OUTPUT ----
// static field via class name: TaskTracker
// static maxUsers: 100
// static field after change: 200
// instance fields are independent: write docs vs review PR

// ---- ANSWER ----
// A static field is one shared value stored on the class, while an instance
// field is a separate value stored on each object.
