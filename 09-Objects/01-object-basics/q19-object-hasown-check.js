/* =============================================================
   09-Objects / 01-object-basics / Q19
   ============================================================= */

// ---- QUESTION ----
// Why is Object.hasOwn() preferred over obj.hasOwnProperty()?

// ---- BEKKHA (Bangla) ----
// Object.hasOwn(obj, key) sudhu object-er NIJER property dekhe, prototype chain noy.
// Purono obj.hasOwnProperty() eki kaj kore, kintu jodi object-e "hasOwnProperty"
// naam-e key thake, tahole sei method overwrite hoye jay ar crash kore.
// Object.create(null) diye banano object-e to hasOwnProperty thake-i na.
// Tai modern code-e Object.hasOwn use korai nirapod.

// ---- CODE ----
const trickyObject = {
  realData: 10,
  hasOwnProperty: "ami ekta string, method noy",
};

console.log("Object.hasOwn realData ->", Object.hasOwn(trickyObject, "realData"));
console.log("Object.hasOwn missing  ->", Object.hasOwn(trickyObject, "missing"));

try {
  console.log(trickyObject.hasOwnProperty("realData"));
} catch (methodError) {
  console.log("purono style bhenge gelo =", methodError.constructor.name);
}

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Object.hasOwn shudhu own property dekhe ar overwrite hoye bhange na.
