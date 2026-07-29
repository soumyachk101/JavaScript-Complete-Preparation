/* =============================================================
   10-DOM / 01-dom-introduction / Q11
   ============================================================= */

// ---- QUESTION ----
// What does the `defer` attribute on a <script> tag do?

// ---- BEKKHA (Bangla) ----
// <script defer src="..."> mane: file-ta download hobe HTML parse-er
// sathe sathe, kintu RUN hobe puro HTML parse sesh hobar por.
// Tai script <head>-e rakhleo sob element pawa jay.
// Bonus: onek defer script thakle tara likhar order-ei chole.
// Trap: defer sudhu external src script-e kaj kore, inline script-e noy.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const currentScriptTag = document.querySelector("script[src]");
  console.log("Script tag paoa gelo?", currentScriptTag !== null);
  console.log("defer on ache?", currentScriptTag.defer);
  console.log("readyState ekhon:", document.readyState);
  console.log("defer thakle readyState hoy 'interactive' - DOM ready.");
}

// ---- OUTPUT ----
// Console: Script tag paoa gelo? true
//          defer on ache? false   (amader index.html-e defer lekha nei)
//          readyState ekhon: interactive
//          defer thakle readyState hoy 'interactive' - DOM ready.
// Try: index.html-e <script defer src="..."> kore dekho, output ek-i thakbe.

// ---- UTTOR (short answer) ----
// defer = download ekhon, run HTML parse-er por - tai head-e rakhleo safe.
