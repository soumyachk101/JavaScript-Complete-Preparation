/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q19
   ============================================================= */

// ---- QUESTION ----
// Does encodeURIComponent followed by decodeURIComponent give back the exact original string?

// ---- BEKKHA (Bangla) ----
// Ha, encode -> decode round trip lossless - accented letter ba emoji thakleo
// hubohu original text-i firbe.
// Kintu decodeURIComponent-ke broken percent sequence (jemon "%E0%A4" er
// ordhek ba lone "%") dile URIError throw kore - tai user data decode korle
// try/catch dia rakha uchit.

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

// ---- UTTOR (short answer) ----
// Ha, round trip lossless - original text hubohu fire ashe.
// Kintu invalid % sequence-e URIError hoy, tai try/catch rakho.
