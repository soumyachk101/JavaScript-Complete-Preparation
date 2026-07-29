/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q04
   ============================================================= */

// ---- QUESTION ----
// What is the difference between a normal script, a script with defer, and a
// script with async?

// ---- EXPLANATION ----
// Normal script: STOPS HTML parsing, runs immediately.
// defer: downloads in the background, runs AFTER HTML finishes, and
// keeps the document order of the files.
// async: runs as soon as the download finishes, no guarantee of order.
// Mistake: thinking async behaves like defer -- with async, order can be random.

// ---- CODE ----
const scriptTagsOnPage = [
  { fileName: "analytics.js", loadMode: "async" },
  { fileName: "app.js", loadMode: "defer" },
  { fileName: "inline-setup.js", loadMode: "normal" },
];

for (const scriptTag of scriptTagsOnPage) {
  let behaviour;
  if (scriptTag.loadMode === "normal") {
    behaviour = "blocks HTML parsing, runs immediately";
  } else if (scriptTag.loadMode === "defer") {
    behaviour = "runs after HTML is parsed, keeps document order";
  } else {
    behaviour = "runs as soon as it downloads, order not guaranteed";
  }
  console.log(scriptTag.fileName + " (" + scriptTag.loadMode + ") -> " + behaviour);
}

const orderSafeModes = scriptTagsOnPage
  .filter((scriptTag) => scriptTag.loadMode !== "async")
  .map((scriptTag) => scriptTag.fileName);
console.log("Order-safe scripts:", orderSafeModes);

// ---- OUTPUT ----
// analytics.js (async) -> runs as soon as it downloads, order not guaranteed
// app.js (defer) -> runs after HTML is parsed, keeps document order
// inline-setup.js (normal) -> blocks HTML parsing, runs immediately
// Order-safe scripts: [ 'app.js', 'inline-setup.js' ]

// ---- ANSWER ----
// defer = after HTML, order preserved; async = whenever it downloads, order not guaranteed.
