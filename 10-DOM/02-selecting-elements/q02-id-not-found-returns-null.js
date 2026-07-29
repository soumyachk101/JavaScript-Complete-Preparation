/* =============================================================
   10-DOM / 02-selecting-elements / Q02
   ============================================================= */

// ---- QUESTION ----
// What does `getElementById` return when no element with that id exists?

// ---- BEKKHA (Bangla) ----
// Na pele null ferot dey - undefined noy, empty object-o noy.
// Null-er upor .textContent ba .style likhle TypeError hoy ar oi script
// tokhon-i bondho hoye jay.
// Tai jekhane element thakteo pare na-o thakte pare, sekhane age check koro
// (if ba optional chaining `?.`).

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const missingElement = document.getElementById("thereIsNoSuchId");
  console.log("Result:", missingElement);
  console.log("Type:", typeof missingElement);

  if (missingElement) {
    missingElement.textContent = "kokhono chalbe na";
  } else {
    console.log("Element nei - tai safe hoye skip korlam.");
  }

  console.log("Optional chaining diye:", missingElement?.textContent);
}

// ---- OUTPUT ----
// Console: Result: null
//          Type: object
//          Element nei - tai safe hoye skip korlam.
//          Optional chaining diye: undefined

// ---- UTTOR (short answer) ----
// Na pele null dey - use korar age if ba `?.` diye check koro.
