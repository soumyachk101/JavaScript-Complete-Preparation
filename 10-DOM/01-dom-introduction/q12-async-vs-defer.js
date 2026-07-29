/* =============================================================
   10-DOM / 01-dom-introduction / Q12
   ============================================================= */

// ---- QUESTION ----
// What is the difference between `async` and `defer` on a script tag?

// ---- BEKKHA (Bangla) ----
// Duitai background-e download kore, kintu run-er somoy alada:
// async -> download sesh hoar SATHE SATHE run, order guarantee nei,
//          DOM ready na-o thakte pare.
// defer -> HTML parse sesh hoar POR run, likhar order-e run.
// Trap: DOM dhorar script-e async dile "null" error paoa khub common.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const scriptTagList = document.querySelectorAll("script");

  scriptTagList.forEach(function (scriptTag, index) {
    console.log("script", index, "-> async:", scriptTag.async, "| defer:", scriptTag.defer);
  });

  console.log("DOM ready ache?", document.readyState !== "loading");
  console.log("Niyom: DOM lage -> defer. Independent analytics -> async.");
}

// ---- OUTPUT ----
// Console: script 0 -> async: false | defer: false
//          DOM ready ache? true
//          Niyom: DOM lage -> defer. Independent analytics -> async.

// ---- UTTOR (short answer) ----
// async = jokhon-tokhon run (order nei), defer = HTML parse-er por order
// mene run.
