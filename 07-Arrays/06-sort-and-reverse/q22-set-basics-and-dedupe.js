/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q22
   ============================================================= */

// ---- QUESTION ----
// What is a Set, how does [...new Set(list)] remove duplicates, and what counts
// as a duplicate for a Set?

// ---- EXPLANATION ----
// A Set is a collection that refuses to store the same value twice. Feed it an array
// and it silently drops repeats, keeping the first occurrence of each value.
// A Set preserves insertion order, so spreading it back with [...] gives an array in
// the original order, minus the duplicates - a one-line dedupe.
// Equality uses SameValueZero: like === except NaN equals NaN, and +0 equals -0.
// Trap: objects compare by reference, so two identical-looking object literals are
// two different values and both survive the dedupe.

// ---- CODE ----
const visits = ["home", "about", "home", "cart", "about", "home"];

const uniqueVisits = [...new Set(visits)];
console.log("Step 1 - original visits ->", visits);
console.log("Step 2 - deduped, order preserved ->", uniqueVisits);
console.log("Step 3 - counts ->", visits.length, "->", uniqueVisits.length);

const pageSet = new Set(visits);
console.log("Step 4 - set size ->", pageSet.size);
console.log("Step 5 - has('cart') ->", pageSet.has("cart"));
pageSet.add("cart");
console.log("Step 6 - adding an existing value changes nothing ->", pageSet.size);
pageSet.add("checkout");
console.log("Step 7 - adding a new value ->", pageSet.size, [...pageSet]);
pageSet.delete("about");
console.log("Step 8 - after delete ->", [...pageSet]);

const oddValues = [NaN, NaN, 0, -0, 1, "1"];
console.log("Step 9 - SameValueZero folds NaN and -0 ->", [...new Set(oddValues)]);
console.log("Step 10 - but 1 and '1' are different values ->", new Set([1, "1"]).size);

const objectList = [{ id: 1 }, { id: 1 }];
console.log("Step 11 - two look-alike objects are not duplicates ->", [...new Set(objectList)].length);

const sameReference = { id: 1 };
console.log("Step 12 - the same reference twice is ->", [...new Set([sameReference, sameReference])].length);

// ---- OUTPUT ----
// Step 1 - original visits -> [ 'home', 'about', 'home', 'cart', 'about', 'home' ]
// Step 2 - deduped, order preserved -> [ 'home', 'about', 'cart' ]
// Step 3 - counts -> 6 -> 3
// Step 4 - set size -> 3
// Step 5 - has('cart') -> true
// Step 6 - adding an existing value changes nothing -> 3
// Step 7 - adding a new value -> 4 [ 'home', 'about', 'cart', 'checkout' ]
// Step 8 - after delete -> [ 'home', 'cart', 'checkout' ]
// Step 9 - SameValueZero folds NaN and -0 -> [ NaN, 0, 1, '1' ]
// Step 10 - but 1 and '1' are different values -> 2
// Step 11 - two look-alike objects are not duplicates -> 2
// Step 12 - the same reference twice is -> 1

// ---- ANSWER ----
// A Set stores each value once and keeps insertion order, so [...new Set(list)] is a
// one-line dedupe. It compares with SameValueZero, and objects compare by reference.
