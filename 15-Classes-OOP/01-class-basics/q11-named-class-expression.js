/* =============================================================
   15-Classes-OOP / 01-class-basics / Q11
   ============================================================= */

// ---- QUESTION ----
// What does the extra name in a named class expression do, and where can that name
// be used?

// ---- EXPLANATION ----
// In `const Outer = class InnerName { ... }` the class gets two names: `Outer` in
// the surrounding scope and `InnerName` only inside the class body.
// The inner name wins for the `name` property, which helps in stack traces.
// The inner name is read-only and invisible from outside the class.
// The trap is trying to use the inner name outside -> that throws a ReferenceError.

// ---- CODE ----
const TaskQueue = class InternalTaskQueue {
  constructor(queueLabel) {
    this.queueLabel = queueLabel;
    this.builtBy = InternalTaskQueue.name;
  }
};

const buildQueue = new TaskQueue("emails");
console.log("outer variable name:", "TaskQueue");
console.log("the class name property uses the inner name:", TaskQueue.name);
console.log("the inner name is visible inside the body:", buildQueue.builtBy);
console.log("queue label:", buildQueue.queueLabel);

try {
  const outsideAttempt = new InternalTaskQueue("logs");
  console.log("this never runs:", outsideAttempt);
} catch (error) {
  console.log("using the inner name outside throws:", error.constructor.name);
}

// ---- OUTPUT ----
// outer variable name: TaskQueue
// the class name property uses the inner name: InternalTaskQueue
// the inner name is visible inside the body: InternalTaskQueue
// queue label: emails
// using the inner name outside throws: ReferenceError

// ---- ANSWER ----
// A named class expression exposes the inner name only inside the class body and
// uses it for the class `name`; outside, only the variable works.
