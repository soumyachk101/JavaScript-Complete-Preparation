/* =============================================================
   10-DOM / 01-dom-introduction / Q08
   ============================================================= */

// ---- QUESTION ----
// What is `document.documentElement` and what is it used for?

// ---- BEKKHA (Bangla) ----
// document.documentElement holo <html> tag-ta nije.
// Eta beshirbhag somoy dorkar hoy: page-er scroll position pete,
// CSS variable set korte, ba theme class ("dark") boshate.
// Trap: theme class body-te boshale kichu CSS (jemon background on html)
// kaj kore na - tai <html>-e boshano bhalo practice.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const rootElement = document.documentElement;
  console.log("documentElement tag:", rootElement.tagName);
  console.log("lang attribute:", rootElement.getAttribute("lang"));
  console.log("Scroll upor theke koto:", rootElement.scrollTop);

  rootElement.style.setProperty("--main-color", "tomato");
  console.log("CSS variable set holo:", rootElement.style.getPropertyValue("--main-color"));
}

// ---- OUTPUT ----
// Console: documentElement tag: HTML
//          lang attribute: en
//          Scroll upor theke koto: 0
//          CSS variable set holo: tomato

// ---- UTTOR (short answer) ----
// documentElement = <html> element; theme class ar CSS variable-er jonno
// ekhane kaj kora hoy.
