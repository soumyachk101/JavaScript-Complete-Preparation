/* =============================================================
   11-Events / 07-advanced-listeners / Q20
   ============================================================= */

// ---- QUESTION ----
// Where does WeakRef fit into cleaning up listeners and their related data?

// ---- EXPLANATION ----
// A WeakRef holds a reference to an object without keeping it alive - if
// nothing else references that object, the garbage collector can still
// collect it, and .deref() then returns undefined instead of a stale object.
// This is a conceptual note, not a pattern to reach for by default: for
// normal listener cleanup, AbortController and removeEventListener are the
// right tools. WeakRef is a specialist tool for caches or registries that
// must not themselves keep entries alive forever.
// The trap is using WeakRef as a substitute for removing a listener - it does
// not remove anything, it only avoids preventing garbage collection.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const trackedElement = document.getElementById("customEventTarget");
  const trackedElementRef = new WeakRef(trackedElement);

  const dereferenced = trackedElementRef.deref();
  console.log("deref() while the element is still alive:", dereferenced !== undefined);
  console.log("WeakRef does not remove listeners - it only avoids blocking garbage collection");
}

// ---- OUTPUT ----
// Browser: the element is still on the page, so deref() succeeds.
// Console: deref() while the element is still alive: true
//          WeakRef does not remove listeners - it only avoids blocking garbage collection

// ---- ANSWER ----
// WeakRef lets code hold a reference without keeping the target alive; it is a
// memory tool, not a listener-removal mechanism.
