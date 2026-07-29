/* =============================================================
   09-Objects / 01-object-basics / Q23
   ============================================================= */

// ---- QUESTION ----
// When you assign one object variable to another, are you copying the object?

// ---- BEKKHA (Bangla) ----
// Na. Object variable-e object-ta thake na, thake ekta REFERENCE (thikana).
// Assign korle sudhu thikana copy hoy, tai duto naam ekta-i object-ke dekhay.
// Ekta diye change korle onno tao change dekhabe - ei ta shob cheye boro trap.
// Ar duita alada object-e same data thakleo === false, karon thikana alada.

// ---- CODE ----
const originalSettings = { theme: "light", fontSize: 14 };
const aliasSettings = originalSettings;

aliasSettings.theme = "dark";
console.log("original bhi paltalo =", originalSettings.theme);
console.log("same reference? ->", originalSettings === aliasSettings);

const lookAlikeSettings = { theme: "dark", fontSize: 14 };
console.log("same data kintu ->", originalSettings === lookAlikeSettings);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Object assign korle reference copy hoy, data noy; tai duto naam ek object dekhay.
