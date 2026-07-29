/* =============================================================
   12-ES6-Features / 03-template-literals / Q14
   ============================================================= */

// ---- QUESTION ----
// What arguments does a tag function receive when you put its name in front of
// a template literal?

// ---- EXPLANATION ----
// Writing tagName`text ${value} more` calls tagName instead of building the
// string directly.
// The first argument is an array of the literal text chunks; every remaining
// argument is one evaluated placeholder, so a rest parameter collects them.
// Because the text is split at every placeholder, strings.length is always
// values.length + 1, and empty strings appear when placeholders touch or sit at
// an edge.
// The tag decides what to return - it does not have to be a string at all.

// ---- CODE ----
function inspectParts(strings, ...values) {
  console.log("text chunks :", strings);
  console.log("values      :", values);
  console.log("chunk count :", strings.length, "value count:", values.length);
  return strings.raw.join("<>");
}

const width = 3;
const height = 4;

const result = inspectParts`Area of ${width} by ${height} is ${width * height}.`;
console.log("returned    :", result);
console.log("return type :", typeof result);

// ---- OUTPUT ----
// text chunks : [ 'Area of ', ' by ', ' is ', '.' ]
// values      : [ 3, 4, 12 ]
// chunk count : 4 value count: 3
// returned    : Area of <> by <> is <>.
// return type : string

// ---- ANSWER ----
// A tag gets the array of literal chunks first and then one argument per
// placeholder, with strings.length always one more than the value count.
