/* =============================================================
   08-Strings / 06-regex-basics / Q20
   ============================================================= */

// ---- QUESTION ----
// What arguments does the replace() callback receive, and why is it stronger than a plain string replacement?

// ---- EXPLANATION ----
// replace() accepts a function instead of a string, and it runs once per match.
// The callback gets (matchedText, ...captureGroups, offset, wholeString), so
// you can compute a different replacement for every single match.
// A string replacement can only paste fixed text plus $1-style references; a
// callback can do arithmetic, lookups or formatting.
// Trap: whatever the callback returns is used as-is, so returning a number is
// fine but returning undefined silently inserts the text "undefined".

// ---- CODE ----
const stockText = "pen 12, book 5, bag 30";

const doubledText = stockText.replace(/\d+/g, (matchedText) => Number(matchedText) * 2);
console.log("doubled ->", doubledText);

stockText.replace(/\d+/g, (matchedText, offset, wholeString) => {
  console.log("match:", matchedText, "| offset:", offset, "| whole length:", wholeString.length);
  return matchedText;
});

const labelledText = stockText.replace(/(\w+) (\d+)/g, (fullMatch, itemName, itemCount) => {
  return itemName.toUpperCase() + "=" + itemCount;
});
console.log("groups in callback ->", labelledText);

const currencyRates = { usd: 110, eur: 120 };
const quoteText = "price in usd and eur";
console.log("lookup ->", quoteText.replace(/usd|eur/g, (code) => code + "(" + currencyRates[code] + ")"));

console.log("returning nothing ->", "a1".replace(/\d/, () => undefined));

// ---- OUTPUT ----
// doubled -> pen 24, book 10, bag 60
// match: 12 | offset: 4 | whole length: 22
// match: 5 | offset: 13 | whole length: 22
// match: 30 | offset: 20 | whole length: 22
// groups in callback -> PEN=12, BOOK=5, BAG=30
// lookup -> price in usd(110) and eur(120)
// returning nothing -> aundefined

// ---- ANSWER ----
// The replace callback receives the match, any groups, the offset and the whole string, so each match can get its own computed replacement.
