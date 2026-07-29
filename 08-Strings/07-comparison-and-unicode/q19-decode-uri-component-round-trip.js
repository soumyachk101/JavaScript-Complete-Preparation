/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q19
   ============================================================= */

// ---- QUESTION ----
// Does encodeURIComponent followed by decodeURIComponent give back the exact original string?

// ---- EXPLANATION ----
// Yes, encode -> decode round trip is lossless — even with accented
// letters or emoji, you get back the exact original text.
// But if decodeURIComponent receives a broken percent sequence (like half
// of "%E0%A4" or a lone "%"), it throws a URIError — so decoding user data
// should be wrapped in try/catch.

// ---- CODE ----
const originalText = "caf\u00E9 & tea \u{1F375}";
const encodedText = encodeURIComponent(originalText);
const decodedText = decodeURIComponent(encodedText);

console.log("original ->", originalText);
console.log("encoded  ->", encodedText);
console.log("decoded  ->", decodedText);
console.log("round trip lossless ->", decodedText === originalText);

try {
  decodeURIComponent("%E0%A4");
} catch (decodeError) {
  console.log("broken sequence ->", decodeError.name);
}

try {
  decodeURIComponent("100%");
} catch (decodeError) {
  console.log("lone percent ->", decodeError.name);
}

// ---- OUTPUT ----
// original -> café & tea 🍵
// encoded  -> caf%C3%A9%20%26%20tea%20%F0%9F%8D%B5
// decoded  -> café & tea 🍵
// round trip lossless -> true
// broken sequence -> URIError
// lone percent -> URIError

// ---- ANSWER ----
// Yes, the round trip is lossless — the exact original text comes back.
// But an invalid % sequence throws a URIError, so keep it in try/catch.
