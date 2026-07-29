/* =============================================================
   08-Strings / 06-regex-basics / Q16
   ============================================================= */

// ---- QUESTION ----
// How do named capture groups like (?<year>\d{4}) make a match easier to read?

// ---- EXPLANATION ----
// Writing (?<name>...) gives a group a label, and the result carries a
// match.groups object where you read match.groups.year instead of match[1].
// This survives refactoring: adding a new group in the middle would break
// numeric indexes, but names keep pointing at the right thing.
// Names also work inside replace() as $<name>.
// Trap: match.groups is undefined when the pattern has no named group at all,
// so reading .groups.year on such a match throws a TypeError.

// ---- CODE ----
const eventText = "Launch on 2025-11-04 at Dhaka.";
const namedDatePattern = /(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/;

const eventMatch = eventText.match(namedDatePattern);
console.log("full  ->", eventMatch[0]);
console.log("year  ->", eventMatch.groups.year);
console.log("month ->", eventMatch.groups.month);
console.log("day   ->", eventMatch.groups.day);
console.log("names still numbered ->", eventMatch[1], eventMatch[2], eventMatch[3]);

const { year: eventYear, day: eventDay } = eventMatch.groups;
console.log("destructured groups ->", eventDay, "of", eventYear);

console.log("reordered ->", eventText.replace(namedDatePattern, "$<day>/$<month>/$<year>"));

const plainMatch = eventText.match(/\d{4}/);
try {
  console.log(plainMatch.groups.year);
} catch (err) {
  console.log("no named groups -> error name:", err.name);
}

// ---- OUTPUT ----
// full  -> 2025-11-04
// year  -> 2025
// month -> 11
// day   -> 04
// names still numbered -> 2025 11 04
// destructured groups -> 04 of 2025
// reordered -> Launch on 04/11/2025 at Dhaka.
// no named groups -> error name: TypeError

// ---- ANSWER ----
// (?<name>...) labels a group so you can read match.groups.name and use $<name> in replace.
