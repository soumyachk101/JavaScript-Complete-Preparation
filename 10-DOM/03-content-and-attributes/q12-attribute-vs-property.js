/* =============================================================
   10-DOM / 03-content-and-attributes / Q12
   ============================================================= */

// ---- QUESTION ----
// What is the difference between an HTML attribute and a DOM property?

// ---- BEKKHA (Bangla) ----
// Attribute = HTML-e ja LEKHA chilo (string, initial value).
// Property = DOM object-er live value (proper type: boolean, number, object).
// Beshirbhag khetre eta sync thake, kintu input-er value ar checkbox-er
// checked-e alada hoye jay - attribute purano value dhore rakhe.
// Niyom: current state chaile PROPERTY use koro.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const userNameInputElement = document.getElementById("userNameInput");

  userNameInputElement.setAttribute("value", "HTML theke");
  console.log("Attribute:", userNameInputElement.getAttribute("value"));
  console.log("Property:", userNameInputElement.value);

  userNameInputElement.value = "JS theke bodlano";
  console.log("Property bodlanor por -> attribute:", userNameInputElement.getAttribute("value"));
  console.log("Property bodlanor por -> property:", userNameInputElement.value);
}

// ---- OUTPUT ----
// Browser: name input-e "JS theke bodlano" lekha thakbe.
// Console: Attribute: HTML theke
//          Property: HTML theke
//          Property bodlanor por -> attribute: HTML theke
//          Property bodlanor por -> property: JS theke bodlano

// ---- UTTOR (short answer) ----
// Attribute = initial HTML string, property = live current value; current
// state-er jonno property.
