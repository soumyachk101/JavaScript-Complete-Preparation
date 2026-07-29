/* =============================================================
   06-Functions / 04-scope-and-closure / Q05
   ============================================================= */

// ---- QUESTION ----
// What is lexical scope, and does a function see variables from where it was written or from where it was called?

// ---- BEKKHA (Bangla) ----
// Lexical scope mane function kon variable dekhbe seta thik hoy code kothay LEKHA hoyeche tar upor.
// Kothay theke CALL kora hocche tar upor noy - JavaScript e dynamic scope nei.
// Tai bhitorer function baiirer function er variable pay, ulta hoy na.
// Common bug: caller function e same naam er variable rekhe bhaba je called function seta dekhbe -> dekhe na,
// se tar nijer lekhar jaygar variable e dekhe.

// ---- CODE ----
const outerLevel = "outer value";

function parentFunction() {
  const parentLevel = "parent value";

  function childFunction() {
    const childLevel = "child value";
    console.log("child sees ->", childLevel, "|", parentLevel, "|", outerLevel);
  }

  childFunction();

  try {
    console.log(childLevel);
  } catch (error) {
    console.log("parent cannot see child ->", error.message);
  }
}

parentFunction();

const themeColor = "blue";

function showTheme() {
  console.log("showTheme sees themeColor ->", themeColor);
}

function callerWithOwnTheme() {
  const themeColor = "red";
  console.log("caller has its own themeColor ->", themeColor);
  showTheme();
}

callerWithOwnTheme();

// ---- OUTPUT ----
// child sees -> child value | parent value | outer value
// parent cannot see child -> childLevel is not defined
// caller has its own themeColor -> red
// showTheme sees themeColor -> blue

// ---- UTTOR (short answer) ----
// JavaScript lexical scope use kore - function tar LEKHAR jaygar variable dekhe, call er jaygar noy.
// Tai showTheme sob somoy blue i dekhbe.
