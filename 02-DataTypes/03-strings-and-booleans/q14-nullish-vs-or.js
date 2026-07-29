/* =============================================================
   02-DataTypes / 03-strings-and-booleans / Q14
   ============================================================= */

// ---- QUESTION ----
// When should you use ?? instead of || for a default value?

// ---- EXPLANATION ----
// || replaces every falsy value, so a legitimate 0, "" or false silently
// becomes the fallback.
// ?? only steps in for null and undefined, which is almost always what
// "missing value" really means. Make ?? your default choice for defaults.

// ---- CODE ----
const settings = { volume: 0, nickname: "", darkMode: false };

console.log("volume with || :", settings.volume || 50);
console.log("volume with ?? :", settings.volume ?? 50);

console.log("nickname with ||:", settings.nickname || "Anonymous");
console.log("nickname with ??:", JSON.stringify(settings.nickname ?? "Anonymous"));

console.log("darkMode with ||:", settings.darkMode || true);
console.log("darkMode with ??:", settings.darkMode ?? true);

console.log("missing key with ??:", settings.language ?? "en");

// ---- OUTPUT ----
// volume with || : 50
// volume with ?? : 0
// nickname with ||: Anonymous
// nickname with ??: ""
// darkMode with ||: true
// darkMode with ??: false
// missing key with ??: en

// ---- ANSWER ----
// Use ?? whenever 0, "" or false are valid values - it only falls back on null
// and undefined.
