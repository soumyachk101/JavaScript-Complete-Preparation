/* =============================================================
   08-Strings / 05-split-join-templates / Q02
   ============================================================= */

// ---- QUESTION ----
// What happens when you split a comma separated string on "," only?

// ---- EXPLANATION ----
// With "," as the separator, the cut happens only at the comma, so any
// space after the comma stays with the item. So "apple, mango" becomes "
// mango", with the space included.
// This extra space later causes bugs in comparisons, so you need to trim() it.
// Both versions are shown side by side below.

// ---- CODE ----
const fruitCsv = "apple, mango, litchi";
const rawParts = fruitCsv.split(",");
const cleanParts = fruitCsv.split(",").map((part) => part.trim());

console.log("raw split       :", JSON.stringify(rawParts));
console.log("trimmed       :", JSON.stringify(cleanParts));
console.log("raw item 1 len  :", rawParts[1].length);
console.log("clean item 1 len:", cleanParts[1].length);

// ---- OUTPUT ----
// raw split       : ["apple"," mango"," litchi"]
// trimmed       : ["apple","mango","litchi"]
// raw item 1 len  : 6
// clean item 1 len: 5

// ---- ANSWER ----
// split(",") only cuts on the comma, leaving spaces in the items — use map(trim) to clean them up.
