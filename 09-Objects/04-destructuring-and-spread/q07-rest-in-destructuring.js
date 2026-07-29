/* =============================================================
   09-Objects / 04-destructuring-and-spread / Q07
   ============================================================= */

// ---- QUESTION ----
// What does the rest pattern (...) collect during object destructuring?

// ---- EXPLANATION ----
// "...restName" gathers every remaining own enumerable key into a brand new
// object. Keys already named in the pattern are excluded from it.
// The rest object is a fresh object, so adding keys to it does not touch the source.
// Common trap: rest must be the LAST element of the pattern - anything after it
// is a syntax error. Also the copy it makes is shallow, not deep.

// ---- CODE ----
const bookRecord = {
  title: "Deep Work",
  author: "Cal Newport",
  publishYear: 2016,
  publisher: "Grand Central",
  pageCount: 296,
};

const { title, author, ...otherDetails } = bookRecord;

console.log("title:", title);
console.log("author:", author);
console.log("otherDetails:", otherDetails);
console.log("rest key count:", Object.keys(otherDetails).length);

// The rest object is independent of the source.
otherDetails.format = "hardcover";
console.log("after adding to rest:", Object.keys(otherDetails));
console.log("source keys unchanged:", Object.keys(bookRecord));

// ---- OUTPUT ----
// title: Deep Work
// author: Cal Newport
// otherDetails: { publishYear: 2016, publisher: 'Grand Central', pageCount: 296 }
// rest key count: 3
// after adding to rest: [ 'publishYear', 'publisher', 'pageCount', 'format' ]
// source keys unchanged: [ 'title', 'author', 'publishYear', 'publisher', 'pageCount' ]

// ---- ANSWER ----
// It collects all remaining own enumerable keys into a new shallow object, and
// it must be written last in the pattern.
