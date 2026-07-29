/* =============================================================
   08-Strings / 06-regex-basics / Q19
   ============================================================= */

// ---- QUESTION ----
// How does split() with a regex handle messy delimiters, and what happens when the pattern contains a capture group?

// ---- EXPLANATION ----
// split() accepts a regex, so one call can handle several delimiters at once:
// /[,;\s]+/ treats any run of comma, semicolon or whitespace as one separator.
// The + is what collapses repeated delimiters — without it every extra comma
// produces an empty string in the result.
// If the pattern has a CAPTURE GROUP, the captured separators are kept and
// interleaved into the returned array.
// Trap: a leading or trailing delimiter still yields an empty string at the
// edges, so trim the text first or filter the result.

// ---- CODE ----
const messyText = "apple, banana;  cherry ,, date;;grape";

console.log("split on comma only ->", JSON.stringify(messyText.split(",")));
console.log("split no plus count ->", messyText.split(/[,;\s]/).length, "pieces, many empty");
console.log("split with plus     ->", JSON.stringify(messyText.split(/[,;\s]+/)));

const edgeText = ", mango, jackfruit,";
console.log("edge delimiters   ->", JSON.stringify(edgeText.split(/[,\s]+/)));
console.log("filtered clean    ->", JSON.stringify(edgeText.split(/[,\s]+/).filter(Boolean)));

const equationText = "8+3-2";
console.log("capture keeps separators ->", JSON.stringify(equationText.split(/([+\-])/)));
console.log("no capture drops them    ->", JSON.stringify(equationText.split(/[+\-]/)));

console.log("limit argument ->", JSON.stringify(messyText.split(/[,;\s]+/, 2)));

// ---- OUTPUT ----
// split on comma only -> ["apple"," banana;  cherry ",""," date;;grape"]
// split no plus count -> 12 pieces, many empty
// split with plus     -> ["apple","banana","cherry","date","grape"]
// edge delimiters   -> ["","mango","jackfruit",""]
// filtered clean    -> ["mango","jackfruit"]
// capture keeps separators -> ["8","+","3","-","2"]
// no capture drops them    -> ["8","3","2"]
// limit argument -> ["apple","banana"]

// ---- ANSWER ----
// A regex separator like /[,;\s]+/ collapses mixed delimiters, and a capture group inside it keeps the separators in the result.
