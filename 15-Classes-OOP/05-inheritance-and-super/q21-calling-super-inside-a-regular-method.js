/* =============================================================
   15-Classes-OOP / 05-inheritance-and-super / Q21
   ============================================================= */

// ---- QUESTION ----
// Is super only usable inside the constructor?

// ---- EXPLANATION ----
// super() as a function call (to run the parent constructor) is only valid
// inside a subclass constructor.
// super.methodName(), though, can be used inside any regular method or
// getter/setter in the subclass, any time you want to call the parent's
// version of that same-named member.
// The trap is thinking "super" always means "the parent constructor" -> most
// of its real use in day-to-day code is super.method() inside ordinary
// methods, not the constructor call.

// ---- CODE ----
class Notifier {
  send(message) {
    return `sending: ${message}`;
  }
}

class LoggingNotifier extends Notifier {
  send(message) {
    // super.send(...) here, well outside the constructor
    const result = super.send(message);
    console.log("logged:", result);
    return result;
  }
}

const notifier = new LoggingNotifier();
console.log("return value:", notifier.send("server is back up"));

// ---- OUTPUT ----
// logged: sending: server is back up
// return value: sending: server is back up

// ---- ANSWER ----
// super() the constructor call only works in a constructor, but
// super.methodName() works in any regular method, getter, or setter.
