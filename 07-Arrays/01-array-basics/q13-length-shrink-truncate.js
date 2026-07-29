/* =============================================================
   07-Arrays / 01-array-basics / Q13
   ============================================================= */

// ---- QUESTION ----
// Assign a smaller number to an array's length property and show that the extra
// elements are permanently deleted.

// ---- EXPLANATION ----
// length isn't just something you read - it's writable, meaning you can set it.
// Setting a smaller value makes JavaScript delete the remaining elements - this is truncation.
// Setting length = 0 empties the whole array, but it's still the same array object
// (a new array isn't created) - so other references also see this change.
// Trap: truncated data does not come back - if you increase the length again you get holes,
// the old values do not return.

// ---- CODE ----
const monthNames = ["Jan", "Feb", "Mar", "Apr", "May"];
console.log("start ->", monthNames, "| length ->", monthNames.length);

monthNames.length = 3;
console.log("after length = 3 ->", monthNames, "| length ->", monthNames.length);

monthNames.length = 5;
console.log("back to length 5 ->", monthNames);
console.log("index 4 value ->", monthNames[4]);

monthNames.length = 0;
console.log("after length = 0 ->", monthNames, "| length ->", monthNames.length);

// ---- OUTPUT ----
// start -> [ 'Jan', 'Feb', 'Mar', 'Apr', 'May' ] | length -> 5
// after length = 3 -> [ 'Jan', 'Feb', 'Mar' ] | length -> 3
// back to length 5 -> [ 'Jan', 'Feb', 'Mar', <2 empty items> ]
// index 4 value -> undefined
// after length = 0 -> [] | length -> 0

// ---- ANSWER ----
// Setting length smaller permanently deletes elements.
// Increasing it again does not bring old data back, you just get holes.
