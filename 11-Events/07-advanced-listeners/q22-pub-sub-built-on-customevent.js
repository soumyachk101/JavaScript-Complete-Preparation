/* =============================================================
   11-Events / 07-advanced-listeners / Q22
   ============================================================= */

// ---- QUESTION ----
// How can CustomEvent be used to build a small publish/subscribe system
// without any external library?

// ---- EXPLANATION ----
// Any EventTarget can act as a message bus: create one with new EventTarget(),
// then "publish" by dispatching a CustomEvent with a detail payload, and
// "subscribe" by calling addEventListener for that event name.
// This gives independent parts of an app a shared channel without direct
// references to each other - the publisher does not need to know who is
// listening, and vice versa.
// The trap is reusing a DOM element as the bus when a plain EventTarget would
// do - mixing app messaging with real DOM events makes both harder to trace.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const messageBus = new EventTarget();

  function publish(topic, payload) {
    messageBus.dispatchEvent(new CustomEvent(topic, { detail: payload }));
  }

  function subscribe(topic, handlerFunction) {
    messageBus.addEventListener(topic, function (topicEvent) {
      handlerFunction(topicEvent.detail);
    });
  }

  subscribe("user:login", function (payload) {
    console.log("subscriber A heard login for", payload.username);
  });
  subscribe("user:login", function (payload) {
    console.log("subscriber B heard login for", payload.username);
  });

  publish("user:login", { username: "amaia" });
}

// ---- OUTPUT ----
// Browser: publishing one event notifies every independent subscriber.
// Console: subscriber A heard login for amaia
//          subscriber B heard login for amaia

// ---- ANSWER ----
// A plain EventTarget plus CustomEvent gives publish (dispatchEvent) and
// subscribe (addEventListener) without any library.
