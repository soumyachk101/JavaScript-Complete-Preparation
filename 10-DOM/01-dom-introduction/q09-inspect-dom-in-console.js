/* =============================================================
   10-DOM / 01-dom-introduction / Q09
   ============================================================= */

// ---- QUESTION ----
// What is the difference between `console.log(element)` and `console.dir(element)`?

// ---- BEKKHA (Bangla) ----
// console.log ekta element-ke HTML-er moto dekhay (tag, attribute).
// console.dir sei element-take JavaScript object-er moto dekhay - sob
// property list kore.
// Debug korar somoy property khunjte console.dir onek beshi kaje lage.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const demoLinkElement = document.getElementById("demoLink");

  console.log("log diye:", demoLinkElement);
  console.dir(demoLinkElement);

  console.log("href property:", demoLinkElement.href);
  console.log("Kon constructor:", demoLinkElement.constructor.name);
}

// ---- OUTPUT ----
// Console: log diye: <a id="demoLink" href="https://example.com">Example link</a>
//          (tarpor ekta expandable object tree - HTMLAnchorElement)
//          href property: https://example.com/
//          Kon constructor: HTMLAnchorElement

// ---- UTTOR (short answer) ----
// log = HTML view, dir = JavaScript object view (property khonjar jonno).
