/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you build an EventEmitter with on() and emit()?

// ---- EXPLANATION ----
// The emitter stores a Map from event name to an array of listener functions, so
// many listeners can wait on the same name.
// emit() looks the name up and calls each listener with whatever arguments were
// passed, which decouples the thing that fires from the things that react.
// The trap is emitting a name nobody registered -> handle the missing key and
// return false instead of crashing on undefined.forEach.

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

const orderEmitter = new EventEmitter();

orderEmitter.on("order-placed", (orderId, amount) => {
  console.log("email listener: confirmation sent for order", orderId, "of", amount);
});
orderEmitter.on("order-placed", (orderId) => {
  console.log("analytics listener: counted order", orderId);
});
orderEmitter.on("order-cancelled", (orderId) => {
  console.log("refund listener: refunding order", orderId);
});

console.log("listeners on order-placed:", orderEmitter.listenerCount("order-placed"));
console.log("emit returned:", orderEmitter.emit("order-placed", 101, 2500));
console.log("emit returned:", orderEmitter.emit("order-cancelled", 101));
console.log("emit with no listeners returned:", orderEmitter.emit("order-shipped", 101));

// ---- OUTPUT ----

// ---- ANSWER ----
// Keep a Map of event name to listener array, push in on() and loop it in emit(),
// returning false when nobody is listening.
