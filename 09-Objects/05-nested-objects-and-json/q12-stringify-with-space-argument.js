/* =============================================================
   09-Objects / 05-nested-objects-and-json / Q12
   ============================================================= */

// ---- QUESTION ----
// What is the third argument of JSON.stringify() for?

// ---- EXPLANATION ----
// The third argument is "space": it pretty-prints the output with indentation.
// A number means that many spaces per level (capped at 10); a string such as
// "\t" is used literally as the indent.
// Real-world use: writing a readable config file or debugging a payload.
// The common trap: the pretty version is bigger on the wire and it is purely
// cosmetic — JSON.parse gives the exact same object either way, so do not use
// spacing for data you are about to send in bulk.

// ---- CODE ----
const serverConfig = {
  host: "localhost",
  port: 8080,
  database: { name: "shop", poolSize: 5 },
};

console.log("compact:");
console.log(JSON.stringify(serverConfig));

console.log("indent of 2:");
console.log(JSON.stringify(serverConfig, null, 2));

console.log("indent with a string:");
console.log(JSON.stringify(serverConfig, null, "--"));

const compactText = JSON.stringify(serverConfig);
const prettyText = JSON.stringify(serverConfig, null, 2);
console.log("sizes =", compactText.length, "vs", prettyText.length);
console.log("same data after parsing =", JSON.parse(prettyText).database.poolSize);

// ---- OUTPUT ----
// compact:
// {"host":"localhost","port":8080,"database":{"name":"shop","poolSize":5}}
// indent of 2:
// {
//   "host": "localhost",
//   "port": 8080,
//   "database": {
//     "name": "shop",
//     "poolSize": 5
//   }
// }
// indent with a string:
// {
// --"host": "localhost",
// --"port": 8080,
// --"database": {
// ----"name": "shop",
// ----"poolSize": 5
// --}
// }
// sizes = 72 vs 100
// same data after parsing = 5

// ---- ANSWER ----
// It is the indentation setting: a number of spaces or an indent string that
// pretty-prints the JSON without changing the data itself.
