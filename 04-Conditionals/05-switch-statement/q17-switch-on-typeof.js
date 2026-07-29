/* =============================================================
   04-Conditionals / 05-switch-statement / Q17
   ============================================================= */

// ---- QUESTION ----
// How can you use `switch (typeof value)` to react differently depending on the
// type of a value?

// ---- EXPLANATION ----
// typeof returns a string, so running a switch on it is quite easy.
// Possible strings: "number", "string", "boolean", "object", "undefined", "function".
// Remember: `typeof null === "object"` -> this is an old JS bug.
// So handle null separately by checking `if (value === null)` beforehand.

// ---- CODE ----
function describeValue(inputValue) {
  if (inputValue === null) {
    console.log("null -> typeof says object, so handling it separately");
    return;
  }
  switch (typeof inputValue) {
    case "number":
      console.log(inputValue, "-> number, doubled is", inputValue * 2);
      break;
    case "string":
      console.log(JSON.stringify(inputValue), "-> string, length", inputValue.length);
      break;
    case "boolean":
      console.log(inputValue, "-> boolean, flipped is", !inputValue);
      break;
    case "object":
      console.log("object -> keys:", Object.keys(inputValue).join(", "));
      break;
    default:
      console.log(typeof inputValue, "-> this type isn't handled");
  }
}

describeValue(7);
describeValue("hello");
describeValue(false);
describeValue({ userName: "rina", userCity: "dhaka" });
describeValue(null);
describeValue(undefined);

// ---- OUTPUT ----
// 7 -> number, doubled is 14
// "hello" -> string, length 5
// false -> boolean, flipped is true
// object -> keys: userName, userCity
// null -> typeof says object, so handling it separately
// undefined -> this type isn't handled

// ---- ANSWER ----
// typeof returns a string, so switch (typeof value) can act based on the type.
// typeof null === "object", so check for null separately first.
