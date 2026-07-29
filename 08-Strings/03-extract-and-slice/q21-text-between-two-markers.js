/* =============================================================
   08-Strings / 03-extract-and-slice / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you extract the text sitting between two marker characters, such as
// the value inside brackets?

// ---- BEKKHA (Bangla) ----
// Duita indexOf lage: opening marker ar closing marker.
// Opening-er index + 1 theke closing-er index porjonto slice korle bhitorer
// text pao. Closing marker khujte indexOf-er second argument (start position)
// dile nested case-e sahajjo hoy.
// Kono ekta marker na thakle -1 ashbe, tai check kora joruri.

// ---- CODE ----
function getTextInsideBrackets(rawText) {
  const openPosition = rawText.indexOf("[");
  const closePosition = rawText.indexOf("]", openPosition + 1);
  if (openPosition === -1 || closePosition === -1) {
    return "";
  }
  return rawText.slice(openPosition + 1, closePosition);
}

console.log("log line ->", getTextInsideBrackets("2024-05-01 [ERROR] disk full"));
console.log("tag line ->", getTextInsideBrackets("price [1299] rupees"));
console.log("bracket nei ->", JSON.stringify(getTextInsideBrackets("no marker here")));

// ---- OUTPUT ----
// log line -> ERROR
// tag line -> 1299
// bracket nei -> ""

// ---- UTTOR (short answer) ----
// Duita marker-er index ber koro, tarpor slice(open + 1, close).
