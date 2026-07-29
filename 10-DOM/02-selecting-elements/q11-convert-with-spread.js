/* =============================================================
   10-DOM / 02-selecting-elements / Q11
   ============================================================= */

// ---- QUESTION ----
// How can the spread operator `[...]` convert a DOM collection to an array?

// ---- BEKKHA (Bangla) ----
// [...nodeList] Array.from-er cheye chhoto ar porhte shohoj.
// Duitai kaj kore karon NodeList ar HTMLCollection duitai iterable.
// Kokhon Array.from bhalo? Jokhon map function ek sathe dite chao,
// ba jokhon jinis-ta iterable noy (sudhu length ache).

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const buttonNodeList = document.querySelectorAll("button");
  const buttonArray = [...buttonNodeList];

  console.log("Array?", Array.isArray(buttonArray));
  console.log("Koyta button:", buttonArray.length);

  const buttonLabelArray = buttonArray.map(function (buttonElement) {
    return buttonElement.textContent.trim();
  });
  console.log("Label gulo:", buttonLabelArray);

  const sortedLabelArray = [...buttonLabelArray].sort();
  console.log("Sort kora:", sortedLabelArray);
}

// ---- OUTPUT ----
// Console: Array? true
//          Koyta button: 9
//          Label gulo: [ 'Add task', 'Click me', 'Submit', '-', '+', ... ]
//          Sort kora: [ '+', '-', 'Add task', ... ]

// ---- UTTOR (short answer) ----
// [...collection] shobcheye chhoto way real array banano - iterable holei chole.
