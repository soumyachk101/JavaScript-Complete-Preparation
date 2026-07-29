/* =============================================================
   09-Objects / 05-nested-objects-and-json / Q10
   ============================================================= */

// ---- QUESTION ----
// What does JSON.stringify() do?

// ---- EXPLANATION ----
// It converts a JavaScript value into a JSON string so it can be sent over a
// network or written to storage, which only accept text.
// Keys and string values always come back in double quotes, and nesting is
// preserved to any depth.
// Real-world use: the body of a POST request, or localStorage.setItem.
// The common trap: the result is a string, not an object — typeof says
// "string", and reading .name on it gives undefined.

// ---- CODE ----
const bookRecord = {
  title: "Deep Work",
  pages: 296,
  inStock: true,
  tags: ["focus", "productivity"],
  author: { firstName: "Cal", lastName: "Newport" },
};

const bookJson = JSON.stringify(bookRecord);
console.log("json text =", bookJson);
console.log("type of the result =", typeof bookJson);
console.log("length in characters =", bookJson.length);
console.log("reading a property on the string =", bookJson.title);

console.log("primitives work too =", JSON.stringify(42), JSON.stringify("hi"), JSON.stringify(null));

// ---- OUTPUT ----
// json text = {"title":"Deep Work","pages":296,"inStock":true,"tags":["focus","productivity"],"author":{"firstName":"Cal","lastName":"Newport"}}
// type of the result = string
// length in characters = 130
// reading a property on the string = undefined
// primitives work too = 42 "hi" null

// ---- ANSWER ----
// JSON.stringify turns a value into its JSON text form; the result is a string,
// so you must parse it back before using it as an object.
