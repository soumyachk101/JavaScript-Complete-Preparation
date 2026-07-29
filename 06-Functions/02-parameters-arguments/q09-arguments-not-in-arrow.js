/* =============================================================
   06-Functions / 02-parameters-arguments / Q09
   ============================================================= */

// ---- QUESTION ----
// Do arrow functions have their own arguments object?

// ---- BEKKHA (Bangla) ----
// Arrow function er nijer arguments object NAI. Arrow er bhitore arguments likhle
// seta enclosing (baire er) regular function er arguments dhore ney -- thik jemon
// this er khetre hoy.
// Common bug: purono regular function ke arrow e convert kore fela, ar arguments
// hoy outer function er value dey noy to ReferenceError dey -- silently bhul answer.
// Node CommonJS file er top level e arguments module wrapper er, tai sekhaneo
// confusing behaviour pabe.
// Fix: arrow function e always rest parameter (...items) use koro.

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

// ---- UTTOR (short answer) ----
// Arrow function er nijer arguments object nai, seta outer function er ta dhore ney.
// Arrow e sob argument dhorte hole rest parameter (...items) use koro.
