/* =============================================================
   12-ES6-Features / 08-modern-syntax-round-up / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you flatten a nested array by a chosen depth, and how does
// `flatMap` combine mapping and flattening into a single pass?

// ---- EXPLANATION ----
// `array.flat(depth)` flattens nested arrays up to `depth` levels deep
// (default depth is 1). Use `Infinity` to flatten all levels regardless of
// nesting. `array.flatMap(callback)` runs `map` and then flattens one level
// deep in a single, slightly more efficient pass - useful when a mapping
// callback returns an array per item (e.g. splitting each string into
// words) and you want a single flat result instead of an array of arrays.

// ---- CODE ----
const shallowNested = [1, [2, 3], [4, [5, 6]]];
console.log("flat() default depth 1 ->", shallowNested.flat());
console.log("flat(2)                ->", shallowNested.flat(2));
console.log("flat(Infinity)         ->", shallowNested.flat(Infinity));

const sentences = ["hello world", "foo bar baz"];
const mappedThenFlat = sentences.map((sentence) => sentence.split(" ")).flat();
const flatMapResult = sentences.flatMap((sentence) => sentence.split(" "));
console.log("map().flat() ->", mappedThenFlat);
console.log("flatMap()    ->", flatMapResult);
console.log(
  "same result?",
  JSON.stringify(mappedThenFlat) === JSON.stringify(flatMapResult)
);

// ---- OUTPUT ----
// flat() default depth 1 -> [ 1, 2, 3, 4, [ 5, 6 ] ]
// flat(2)                -> [ 1, 2, 3, 4, 5, 6 ]
// flat(Infinity)         -> [ 1, 2, 3, 4, 5, 6 ]
// map().flat() -> [ 'hello', 'world', 'foo', 'bar', 'baz' ]
// flatMap()    -> [ 'hello', 'world', 'foo', 'bar', 'baz' ]
// same result? true

// ---- ANSWER ----
// `flat(depth)` flattens nested arrays by the given depth; `flatMap()` maps
// each item and flattens one level in a single combined pass.
