/* =============================================================
   06-Functions / 02-parameters-arguments / Q23
   ============================================================= */

// ---- QUESTION ----
// How do you make a defensive copy of an object or array parameter so the
// caller's data is never mutated?

// ---- BEKKHA (Bangla) ----
// Defensive copy mane function er suru tei parameter er ekta copy banano ar
// shudhu sei copy tei kaj kora -- tahole caller er data nirapod thake.
// Shallow copy ({...obj} ba [...arr]) top level bachay, kintu nested object
// tokhono share thake -- setai lukono bug.
// Deep copy dorkar hole modern structuredClone() use koro; JSON.parse(JSON.stringify())
// purono trick kintu Date, undefined, Map, function nosto kore dey.
// Common bug: shallow copy kore bhaba sob safe, tarpor nested field change kore
// caller er data noshto kora.

// ---- CODE ----
// Shallow copy protects the top level
const userSettings = { themeName: "light", fontScale: 1 };
function withDarkMode(settingsParam) {
  const settingsCopy = { ...settingsParam };
  settingsCopy.themeName = "dark";
  return settingsCopy;
}
const darkSettings = withDarkMode(userSettings);
console.log("original userSettings:", userSettings);
console.log("returned darkSettings:", darkSettings);

// Array version
const cartItems = ["Book", "Pen"];
function withExtraItem(itemList, newItem) {
  const itemsCopy = [...itemList];
  itemsCopy.push(newItem);
  return itemsCopy;
}
console.log("withExtraItem returned:", withExtraItem(cartItems, "Bag"));
console.log("original cartItems:", cartItems);

// Shallow copy is NOT enough for nested data
const orderRecord = { orderId: 7, customer: { cityName: "Kolkata" } };
function shallowMove(orderParam) {
  const orderCopy = { ...orderParam };
  orderCopy.customer.cityName = "Pune";  // still the SAME nested object
  return orderCopy;
}
shallowMove(orderRecord);
console.log("after shallow copy attempt:", JSON.stringify(orderRecord), "(nested LEAKED)");

// Deep copy with structuredClone -> fully safe
const safeOrder = { orderId: 8, customer: { cityName: "Kolkata" } };
function deepMove(orderParam) {
  const orderCopy = structuredClone(orderParam);
  orderCopy.customer.cityName = "Pune";
  return orderCopy;
}
const movedOrder = deepMove(safeOrder);
console.log("original safeOrder:", JSON.stringify(safeOrder));
console.log("returned movedOrder:", JSON.stringify(movedOrder));

// Why JSON round-trip is risky
const eventRecord = { eventName: "signup", createdAt: new Date("2024-01-01"), noteText: undefined };
const jsonCopy = JSON.parse(JSON.stringify(eventRecord));
console.log("JSON copy createdAt type:", typeof jsonCopy.createdAt, "| noteText key kept?", "noteText" in jsonCopy);

// ---- OUTPUT ----
// original userSettings: { themeName: 'light', fontScale: 1 }
// returned darkSettings: { themeName: 'dark', fontScale: 1 }
// withExtraItem returned: [ 'Book', 'Pen', 'Bag' ]
// original cartItems: [ 'Book', 'Pen' ]
// after shallow copy attempt: {"orderId":7,"customer":{"cityName":"Pune"}} (nested LEAKED)
// original safeOrder: {"orderId":8,"customer":{"cityName":"Kolkata"}}
// returned movedOrder: {"orderId":8,"customer":{"cityName":"Pune"}}
// JSON copy createdAt type: string | noteText key kept? false

// ---- UTTOR (short answer) ----
// Function er suru tei parameter copy koro ({...obj} / [...arr]) tahole caller er data safe.
// Nested data thakle shallow copy jothesto noy -- structuredClone() use koro.
