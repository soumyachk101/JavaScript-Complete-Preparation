/* =============================================================
   09-Objects / 03-object-static-methods / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you make a copy of an object with Object.assign()?

// ---- BEKKHA (Bangla) ----
// Object.assign({}, source) - prothom argument-ta TARGET, sekhane shob copy hoy.
// Khali {} dile notun object pao, tai original safe thake.
// Bhul kore Object.assign(source, extra) likhle SOURCE-take-i bodle dey - trap.
// Return value target-ta-i, notun kichu noy.

// ---- CODE ----
const defaultSettings = { theme: "light", fontSize: 14 };

const copiedSettings = Object.assign({}, defaultSettings);
copiedSettings.theme = "dark";

console.log("original =", defaultSettings);
console.log("copy =", copiedSettings);
console.log("alada object? ->", defaultSettings !== copiedSettings);

const targetHolder = {};
const returnedValue = Object.assign(targetHolder, defaultSettings);
console.log("return === target ->", returnedValue === targetHolder);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Object.assign({}, src) copy dey; prothom argument-i target, seta mutate hoy.
