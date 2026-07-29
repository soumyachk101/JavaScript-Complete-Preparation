/* =============================================================
   04-Conditionals / 05-switch-statement / Q17
   ============================================================= */

// ---- QUESTION ----
// How can you use `switch (typeof value)` to react differently depending on the
// type of a value?

// ---- BEKKHA (Bangla) ----
// typeof ekta string ferot dey, tai tar upor switch chalano khub sohoj.
// Sombhabbo string: "number", "string", "boolean", "object", "undefined", "function".
// Mone rekho: typeof null === "object" -> ei ta JS-er purono bug.
// Tai null alada kore handle korte hole age if (value === null) check koro.

// ---- CODE ----
function describeValue(inputValue) {
  if (inputValue === null) {
    console.log("null -> typeof bole object, tai alada kore dhorlam");
    return;
  }
  switch (typeof inputValue) {
    case "number":
      console.log(inputValue, "-> number, double korle", inputValue * 2);
      break;
    case "string":
      console.log(JSON.stringify(inputValue), "-> string, length", inputValue.length);
      break;
    case "boolean":
      console.log(inputValue, "-> boolean, ulto korle", !inputValue);
      break;
    case "object":
      console.log("object -> keys:", Object.keys(inputValue).join(", "));
      break;
    default:
      console.log(typeof inputValue, "-> ei type handle kori na");
  }
}

describeValue(7);
describeValue("hello");
describeValue(false);
describeValue({ userName: "rina", userCity: "dhaka" });
describeValue(null);
describeValue(undefined);

// ---- OUTPUT ----
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// typeof string ferot dey, tai switch (typeof value) diye type onujayi kaj kora jay.
// typeof null === "object", tai null age alada kore check koro.
