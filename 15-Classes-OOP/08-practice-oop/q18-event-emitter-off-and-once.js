/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q18
   ============================================================= */

// ---- QUESTION ----
// How do off() and once() work on an EventEmitter?

// ---- EXPLANATION ----
// off() removes a listener by identity, so you must pass the exact same function
// reference you registered.
// once() wraps your listener in a function that removes itself first and then calls
// through, so it can never fire twice.
// The trap is calling off(name, () => {}) with a brand new arrow function -> it is a
// different object, matches nothing, and the old listener keeps firing forever.

// ---- CODE ----
class EventEmitter {
  #listenersByEvent = new Map();

  on(eventName, listener) {
    if (!this.#listenersByEvent.has(eventName)) {
      this.#listenersByEvent.set(eventName, []);
    }
    this.#listenersByEvent.get(eventName).push(listener);
    return this;
  }

  off(eventName, listener) {
    const listeners = this.#listenersByEvent.get(eventName);
    if (!listeners) {
      return false;
    }
    const targetIndex = listeners.indexOf(listener);
    if (targetIndex === -1) {
      return false;
    }
    listeners.splice(targetIndex, 1);
    return true;
  }

  once(eventName, listener) {
    const wrappedListener = (...args) => {
      this.off(eventName, wrappedListener);
      listener(...args);
    };
    return this.on(eventName, wrappedListener);
  }

  emit(eventName, ...args) {
    const listeners = this.#listenersByEvent.get(eventName);
    if (!listeners || listeners.length === 0) {
      return false;
    }
    for (const listener of [...listeners]) {
      listener(...args);
    }
    return true;
  }

  listenerCount(eventName) {
    return (this.#listenersByEvent.get(eventName) ?? []).length;
  }
}

const downloadEmitter = new EventEmitter();

function logProgress(percent) {
  console.log("progress listener:", percent + "%");
}

downloadEmitter.on("progress", logProgress);
downloadEmitter.once("progress", (percent) => {
  console.log("once listener fired at", percent + "%");
});

console.log("listeners before any emit:", downloadEmitter.listenerCount("progress"));
downloadEmitter.emit("progress", 25);
console.log("listeners after the first emit:", downloadEmitter.listenerCount("progress"));
downloadEmitter.emit("progress", 50);

console.log("off with a fresh arrow function:", downloadEmitter.off("progress", (percent) => percent));
console.log("off with the original reference:", downloadEmitter.off("progress", logProgress));
console.log("listeners left:", downloadEmitter.listenerCount("progress"));
console.log("emit after removing everyone:", downloadEmitter.emit("progress", 100));

// ---- OUTPUT ----

// ---- ANSWER ----
// off() matches listeners by reference identity, and once() registers a self-removing
// wrapper so the listener runs exactly one time.
