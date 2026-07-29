/* =============================================================
   06-Functions / 02-parameters-arguments / Q09
   ============================================================= */

// ---- QUESTION ----
// Do arrow functions have their own arguments object?

// ---- EXPLANATION ----
// An arrow function does NOT have its own arguments object. Writing arguments
// inside an arrow captures the enclosing (outer) regular function's arguments --
// exactly like what happens with `this`.
// Common bug: converting an old regular function to an arrow, and arguments
// then gives the outer function's value instead, or a ReferenceError -- a
// silently wrong answer.
// At the top level of a Node CommonJS file, arguments belongs to the module
// wrapper, so you'll see confusing behavior there too.
// Fix: always use a rest parameter (...items) in arrow functions.

// ---- CODE ----
function outerLogger(firstTag, secondTag) {
  const regularInner = function () {
    return "regularInner sees " + arguments.length + " argument(s): " + Array.from(arguments).join(", ");
  };

  const arrowInner = () => {
    return "arrowInner sees " + arguments.length + " argument(s): " + Array.from(arguments).join(", ");
  };

  console.log(regularInner("own-1", "own-2", "own-3"));
  console.log(arrowInner("own-1", "own-2", "own-3"));
  console.log("outer received:", firstTag, secondTag);
}

outerLogger("outer-A", "outer-B");

// Arrow with rest parameter -> this always works and is the modern way
const joinTags = (...tagList) => {
  console.log("arrow rest tagList is a real array?", Array.isArray(tagList));
  return tagList.join(" | ");
};
console.log("joinTags:", joinTags("js", "functions", "params"));

// Proof: arrow has no own binding, so typeof check happens on the outer scope
function checkArrowBinding() {
  const showLength = () => arguments.length;
  return showLength("ignored-1", "ignored-2");
}
console.log("Arrow returned outer arguments length:", checkArrowBinding("a", "b", "c"));

// ---- OUTPUT ----
// regularInner sees 3 argument(s): own-1, own-2, own-3
// arrowInner sees 2 argument(s): outer-A, outer-B
// outer received: outer-A outer-B
// arrow rest tagList is a real array? true
// joinTags: js | functions | params
// Arrow returned outer arguments length: 3

// ---- ANSWER ----
// An arrow function has no own arguments object, it captures the outer function's.
// To collect all arguments in an arrow, use a rest parameter (...items).
