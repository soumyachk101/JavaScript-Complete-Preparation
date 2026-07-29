/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q23
   ============================================================= */

// ---- QUESTION ----
// How do you implement debounce with setTimeout so that a rapidly repeated call only runs once after the calls stop?

// ---- BEKKHA (Bangla) ----
// Debounce mane: joto khon call ashte thakbe, timer bar bar reset hobe;
// sesh call er por wait time chup chap gele tokhon ekbar asol function chalbe.
// Use case: search box e protita keypress e API na mere, thamar por ekbar mara.
// Implementation: closure e timerId rakho, protita call e clearTimeout kore notun setTimeout.
// Common bug: timerId ke returned function er BHITORE declare kora - tokhon protibar
// notun variable hoy, purono timer cancel hoy na ar debounce kaj kore na.

// ---- CODE ----
function debounceFunction(originalFunction, waitMilliseconds) {
  let timerId = null; // must live outside the returned function
  return function debouncedVersion(...callArguments) {
    clearTimeout(timerId);
    timerId = setTimeout(() => {
      originalFunction(...callArguments);
    }, waitMilliseconds);
  };
}

function runSearch(searchText) {
  console.log("SEARCH FIRED for:", searchText);
}

const debouncedSearch = debounceFunction(runSearch, 100);

console.log("user starts typing ...");
debouncedSearch("j");
setTimeout(() => {
  console.log("typed: ja");
  debouncedSearch("ja");
}, 30);
setTimeout(() => {
  console.log("typed: jav");
  debouncedSearch("jav");
}, 60);
setTimeout(() => {
  console.log("typed: java");
  debouncedSearch("java");
}, 90);

setTimeout(() => {
  console.log("four keypresses happened, but the search fired only once above");
}, 300);

console.log("sync code finished, timers are pending");

// ---- OUTPUT ----
// __OUTPUT__

// ---- UTTOR (short answer) ----
// Debounce protita call e timer reset kore, thamar por ekbar chole.
// timerId closure e rakhte hobe, naile clearTimeout kaj korbe na.
