/* =============================================================
   04-Conditionals / 05-switch-statement / Q28
   ============================================================= */

// ---- QUESTION ----
// How do you refactor a large switch into a Map of handler functions, and how do
// the two versions compare?

// ---- BEKKHA (Bangla) ----
// Boro switch onek somoy sudhu "key -> ki kaj" table, tokhon Map bhalo choice.
// Map-e key jekono type hote pare ar map.get(key) diye handler pao.
// Notun option add korte switch edit korte hoy na, sudhu map.set() korlei hoy.
// Map-e prototype key-er ("toString") problem nei, ar map.size soja pao.
// Kintu choto ba fallthrough-wala logic-e switch-i sohoj ar tortori.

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
console.log("map-e notun handler add korlam, switch chhute hoy ni");
console.log("refund ->", handleWithMap("refund", "rina"));
console.log("eventHandlers.size =", eventHandlers.size);

// ---- OUTPUT ----
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// Boro switch-ke Map<key, handlerFunction> banao, tar por map.get(key) call koro.
// Map extend kora sohoj; choto ba fallthrough logic-e switch-i bhalo.
