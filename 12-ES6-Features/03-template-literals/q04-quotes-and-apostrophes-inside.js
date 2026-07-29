/* =============================================================
   12-ES6-Features / 03-template-literals / Q04
   ============================================================= */

// ---- QUESTION ----
// Why can a template literal hold apostrophes and double quotes without any
// backslash escaping?

// ---- EXPLANATION ----
// A string ends at the same character that opened it, so a single-quoted string
// must escape every apostrophe and a double-quoted string must escape every
// double quote.
// A template literal opens and closes with a backtick, a character that almost
// never appears in ordinary prose, so both quote styles stay plain text.
// This matters most for English text with apostrophes and for HTML attributes,
// which are full of double quotes.
// The trap is that a literal backtick or a literal ${ still needs escaping.

// ---- CODE ----
const oldWaySingle = 'It\'s a "great" day';
const oldWayDouble = "It's a \"great\" day";
const newWay = `It's a "great" day`;

console.log("escaped single quotes:", oldWaySingle);
console.log("escaped double quotes:", oldWayDouble);
console.log("template, no escapes :", newWay);
console.log("all identical:", oldWaySingle === oldWayDouble && oldWayDouble === newWay);

const linkTarget = "/reports";
console.log(`<a href="${linkTarget}" title="Ada's reports">Open</a>`);

// ---- OUTPUT ----
// escaped single quotes: It's a "great" day
// escaped double quotes: It's a "great" day
// template, no escapes : It's a "great" day
// all identical: true
// <a href="/reports" title="Ada's reports">Open</a>

// ---- ANSWER ----
// Backticks delimit the string, so ' and " are ordinary characters inside a
// template literal and need no backslash.
