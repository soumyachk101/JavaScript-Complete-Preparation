/* =============================================================
   09-Objects / 07-map-set-vs-object / Q12
   ============================================================= */

// ---- QUESTION ----
// What are the main Set methods, and why is set.has() better than array.includes()?

// ---- EXPLANATION ----
// The core methods are .add(value), .has(value), .delete(value), .clear() and
// the .size property.
// .add returns the Set itself so calls can be chained; .delete returns a
// boolean telling you whether something was actually removed.
// .has is a hash lookup, roughly constant time, while array.includes scans the
// array from the start — a real difference inside a loop over many items.
// Common trap: expecting .delete() to throw on a missing value. It just
// returns false, so check the return value if you care.

// ---- CODE ----
const bannedWordSet = new Set();
bannedWordSet.add("spam").add("scam").add("fake");
console.log("after chained adds =", bannedWordSet);

console.log("has scam =", bannedWordSet.has("scam"));
console.log("has genuine =", bannedWordSet.has("genuine"));

console.log("delete an existing value =", bannedWordSet.delete("scam"));
console.log("delete a missing value =", bannedWordSet.delete("scam"));
console.log("size now =", bannedWordSet.size);

const allowedWordList = ["hello", "world", "friend"];
console.log("array includes friend =", allowedWordList.includes("friend"));
const allowedWordSet = new Set(allowedWordList);
console.log("set has friend =", allowedWordSet.has("friend"));

bannedWordSet.clear();
console.log("after clear, size =", bannedWordSet.size);

// ---- OUTPUT ----
// after chained adds = Set(3) { 'spam', 'scam', 'fake' }
// has scam = true
// has genuine = false
// delete an existing value = true
// delete a missing value = false
// size now = 2
// array includes friend = true
// set has friend = true
// after clear, size = 0

// ---- ANSWER ----
// add, has, delete, clear and size; .has is a near constant-time hash lookup while array.includes scans every element.
