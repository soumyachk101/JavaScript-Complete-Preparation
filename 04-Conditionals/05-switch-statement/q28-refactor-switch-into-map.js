/* =============================================================
   04-Conditionals / 05-switch-statement / Q28
   ============================================================= */

// ---- QUESTION ----
// How do you refactor a large switch into a Map of handler functions, and how do
// the two versions compare?

// ---- EXPLANATION ----
// A large switch is often just a "key -> what to do" table, and a Map is a good choice then.
// In a Map, keys can be any type, and `map.get(key)` gives you the handler.
// Adding a new option doesn't require editing the switch, just call `map.set()`.
// A Map has no prototype key problem (like "toString"), and `map.size` is easy to get.
// But for small or fallthrough-based logic, a switch is still simpler and faster.

// ---- CODE ----
function handleWithSwitch(eventName, payloadValue) {
  switch (eventName) {
    case "login":
      return "welcome " + payloadValue;
    case "logout":
      return "bye " + payloadValue;
    case "purchase":
      return "invoice for " + payloadValue;
    default:
      return "unhandled event: " + eventName;
  }
}

const eventHandlers = new Map([
  ["login", (payloadValue) => "welcome " + payloadValue],
  ["logout", (payloadValue) => "bye " + payloadValue],
  ["purchase", (payloadValue) => "invoice for " + payloadValue]
]);

function handleWithMap(eventName, payloadValue) {
  const handlerFunction = eventHandlers.get(eventName);
  if (!handlerFunction) {
    return "unhandled event: " + eventName;
  }
  return handlerFunction(payloadValue);
}

const eventList = ["login", "logout", "purchase", "refund"];
for (const eventName of eventList) {
  const switchResult = handleWithSwitch(eventName, "rina");
  const mapResult = handleWithMap(eventName, "rina");
  console.log(eventName, "-> switch:", switchResult, "| map:", mapResult, "| same:", switchResult === mapResult);
}

eventHandlers.set("refund", (payloadValue) => "refund started for " + payloadValue);
console.log("added a new handler to the map, the switch wasn't touched");
console.log("refund ->", handleWithMap("refund", "rina"));
console.log("eventHandlers.size =", eventHandlers.size);

// ---- OUTPUT ----
// login -> switch: welcome rina | map: welcome rina | same: true
// logout -> switch: bye rina | map: bye rina | same: true
// purchase -> switch: invoice for rina | map: invoice for rina | same: true
// refund -> switch: unhandled event: refund | map: unhandled event: refund | same: true
// added a new handler to the map, the switch wasn't touched
// refund -> refund started for rina
// eventHandlers.size = 4

// ---- ANSWER ----
// Turn a large switch into a Map<key, handlerFunction>, then call map.get(key).
// A Map is easy to extend; for small or fallthrough logic, a switch is still better.
