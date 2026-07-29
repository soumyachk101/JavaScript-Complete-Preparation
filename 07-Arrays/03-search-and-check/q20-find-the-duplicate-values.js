/* =============================================================
   07-Arrays / 03-search-and-check / Q20
   ============================================================= */

// ---- QUESTION ----
// Do not just detect that duplicates exist - return the actual duplicated values
// from an array of email addresses, listing each duplicated value only once.

// ---- EXPLANATION ----
// Knowing which values are duplicated is more useful than just knowing that duplicates exist.
// We keep previously seen values in one Set, and duplicated ones in another Set.
// The reason for two Sets: even if a value appears three times, it will only appear once in the result.
// Trap: indexOf(value) !== lastIndexOf(value) also works but is O(n^2), slow on large data.
// Trap: sorting and comparing neighbors destroys the original order.

// ---- CODE ----
const submittedEmails = [
  "a@mail.com",
  "b@mail.com",
  "a@mail.com",
  "c@mail.com",
  "b@mail.com",
  "a@mail.com",
];

function findDuplicateValues(valueList) {
  const seenValues = new Set();
  const duplicateValues = new Set();
  for (const value of valueList) {
    if (seenValues.has(value)) {
      duplicateValues.add(value);
    } else {
      seenValues.add(value);
    }
  }
  return [...duplicateValues];
}

console.log("Step 1 - submitted emails:", submittedEmails.length);
console.log("Step 2 - unique emails:", [...new Set(submittedEmails)]);
console.log("Step 3 - duplicated emails:", findDuplicateValues(submittedEmails));
console.log("Step 4 - duplicates on a clean list:", findDuplicateValues(["x@mail.com", "y@mail.com"]));

const slowDuplicates = submittedEmails.filter(
  (email, position) => submittedEmails.indexOf(email) !== position
);
console.log("Step 5 - slow O(n^2) version keeps repeats:", slowDuplicates);
console.log("Step 6 - deduped slow version:", [...new Set(slowDuplicates)]);

const occurrenceCounts = {};
for (const email of submittedEmails) {
  occurrenceCounts[email] = (occurrenceCounts[email] ?? 0) + 1;
}
console.log("Step 7 - occurrence counts:", occurrenceCounts);

const mostRepeatedEmail = Object.keys(occurrenceCounts).find(
  (email) => occurrenceCounts[email] === Math.max(...Object.values(occurrenceCounts))
);
console.log("Step 8 - most repeated email:", mostRepeatedEmail);

// ---- OUTPUT ----
// Step 1 - submitted emails: 6
// Step 2 - unique emails: [ 'a@mail.com', 'b@mail.com', 'c@mail.com' ]
// Step 3 - duplicated emails: [ 'a@mail.com', 'b@mail.com' ]
// Step 4 - duplicates on a clean list: []
// Step 5 - slow O(n^2) version keeps repeats: [ 'a@mail.com', 'b@mail.com', 'a@mail.com' ]
// Step 6 - deduped slow version: [ 'a@mail.com', 'b@mail.com' ]
// Step 7 - occurrence counts: { 'a@mail.com': 3, 'b@mail.com': 2, 'c@mail.com': 1 }
// Step 8 - most repeated email: a@mail.com

// ---- ANSWER ----
// Two Sets (seen and duplicate) let you find the duplicated values in a single pass.
// If you need counts, use an object/Map with a counter to know how many times each appears.
