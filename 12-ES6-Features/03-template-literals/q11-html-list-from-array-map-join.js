/* =============================================================
   12-ES6-Features / 03-template-literals / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you turn an array into an HTML list using map and join inside a
// template literal?

// ---- EXPLANATION ----
// map converts each item into its own small template, and join glues the pieces
// with the separator you want - usually a newline for readable markup.
// The whole result then drops into one placeholder of an outer template that
// carries the wrapper tags.
// This replaces the old pattern of declaring an empty string and appending to
// it inside a loop.
// The trap is forgetting join: a bare array in a placeholder is joined with
// commas, so stray commas appear between your tags.

// ---- CODE ----
const fruits = ["apple", "banana", "cherry"];

let oldWay = "<ul>";
for (const fruit of fruits) {
  oldWay += "<li>" + fruit + "</li>";
}
oldWay += "</ul>";
console.log("old way:", oldWay);

const listItems = fruits.map((fruit) => `  <li>${fruit}</li>`).join("\n");
const newWay = `<ul>\n${listItems}\n</ul>`;
console.log("new way:");
console.log(newWay);

console.log("forgot join:", `<ul>${fruits.map((fruit) => `<li>${fruit}</li>`)}</ul>`);

// ---- OUTPUT ----
// old way: <ul><li>apple</li><li>banana</li><li>cherry</li></ul>
// new way:
// <ul>
//   <li>apple</li>
//   <li>banana</li>
//   <li>cherry</li>
// </ul>
// forgot join: <ul><li>apple</li>,<li>banana</li>,<li>cherry</li></ul>

// ---- ANSWER ----
// Use array.map to build one template per item and join them, then place the
// joined string in the outer template - without join you get commas.
