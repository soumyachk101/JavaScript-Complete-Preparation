/* =============================================================
   08-Strings / 01-string-basics / Q07
   ============================================================= */

// ---- QUESTION ----
// What exactly does the .length property of a string report, and is it a method?

// ---- BEKKHA (Bangla) ----
// .length holo property, function noy, tai bracket () lagate hoy na.
// Eta string-er moddhe koyta character ache seta dey, index noy.
// Sesh index sob somoy length - 1, karon index 0 theke shuru.
// Trap holo: .length() likhle "not a function" error ashe.

// ---- CODE ----
const languageName = "JavaScript";

console.log("languageName ->", languageName);
console.log("length ->", languageName.length);
console.log("sesh index ->", languageName.length - 1);
console.log("sesh character ->", languageName[languageName.length - 1]);

try {
  console.log(languageName.length());
} catch (lengthError) {
  console.log("length() call korle ->", lengthError.message);
}

// ---- OUTPUT ----
// languageName -> JavaScript
// length -> 10
// sesh index -> 9
// sesh character -> t
// length() call korle -> languageName.length is not a function

// ---- UTTOR (short answer) ----
// .length ekta property, character count dey; sesh index holo length - 1.
