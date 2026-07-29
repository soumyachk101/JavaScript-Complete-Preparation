/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q04
   ============================================================= */

// ---- QUESTION ----
// What is the difference between a normal script, a script with defer, and a
// script with async?

// ---- BEKKHA (Bangla) ----
// Normal script: HTML parsing THAMIYE dey, sathe sathe chole.
// defer: background-e download hoy, chole HTML sesh howar PORE, ar
// file-gulo document order maintain kore.
// async: download sesh hotei chole, order-er kono guarantee nei.
// Bhul: async-ke defer-er moto bhaba -- async-e order random hote pare.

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

// ---- UTTOR (short answer) ----
// defer = HTML-er pore, order thik; async = jokhon namlo tokhon, order thik na.
