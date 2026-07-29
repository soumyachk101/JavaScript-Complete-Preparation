/* =============================================================
   09-Objects / 05-nested-objects-and-json / Q19
   ============================================================= */

// ---- QUESTION ----
// What happens when you stringify an object that references itself?

// ---- EXPLANATION ----
// JSON is a tree, so it cannot describe a cycle. If a value points back to an
// ancestor, stringify would recurse forever, so it throws a TypeError about a
// circular structure instead.
// Real-world use: parent/child trees and DOM-like structures hit this often.
// The common trap: the same object appearing TWICE side by side is fine — it is
// simply written out twice. Only a true cycle is an error. Break cycles with a
// replacer that drops the back-reference.

// ---- CODE ----
const parentNode = { name: "parent" };
const childNode = { name: "child", parent: parentNode };
parentNode.firstChild = childNode;

try {
  JSON.stringify(parentNode);
} catch (cycleError) {
  console.log("caught name =", cycleError.name);
  console.log("caught message starts with =", cycleError.message.split("\n")[0]);
}

const safeText = JSON.stringify(parentNode, (currentKey, currentValue) =>
  currentKey === "parent" ? undefined : currentValue
);
console.log("cycle removed =", safeText);

const sharedValue = { id: 1 };
console.log("shared twice is fine =", JSON.stringify({ left: sharedValue, right: sharedValue }));

// ---- OUTPUT ----
// caught name = TypeError
// caught message starts with = Converting circular structure to JSON
// cycle removed = {"name":"parent","firstChild":{"name":"child"}}
// shared twice is fine = {"left":{"id":1},"right":{"id":1}}

// ---- ANSWER ----
// JSON.stringify throws a TypeError for a circular structure; drop the
// back-reference with a replacer, while merely repeated references are fine.
