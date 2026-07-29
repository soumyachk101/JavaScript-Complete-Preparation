/* =============================================================
   10-DOM / 03-content-and-attributes / Q21
   ============================================================= */

// ---- QUESTION ----
// How does the `dataset` property map to `data-*` attributes?

// ---- EXPLANATION ----
// Any attribute starting with data- is yours to invent, and the browser mirrors
// all of them into element.dataset.
// The name mapping drops the data- prefix and turns kebab-case into camelCase:
// data-user-id -> dataset.userId.
// Writing dataset.signupDate creates the data-signup-date attribute for real,
// and delete dataset.someKey removes it.
// Everything is still a string, so convert numbers and dates yourself.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const profileChipElement = document.getElementById("profileChip");

  console.log("data-user-id ->", profileChipElement.dataset.userId);
  console.log("data-signup-date ->", profileChipElement.dataset.signupDate);
  console.log("still a string:", typeof profileChipElement.dataset.userId);

  profileChipElement.dataset.lastSeen = "2026-07-29";
  console.log("writing dataset created the attribute:", profileChipElement.getAttribute("data-last-seen"));

  console.log("every data key:", Object.keys(profileChipElement.dataset).join(", "));

  delete profileChipElement.dataset.signupDate;
  console.log("after delete, attribute present?", profileChipElement.hasAttribute("data-signup-date"));
  console.log("a key that was never set:", profileChipElement.dataset.nothingHere);
}

// ---- OUTPUT ----
// Browser: nothing visible changes - inspect #profileChip to see the new
//          data-last-seen attribute and the missing data-signup-date.
// Console: data-user-id -> 42
//          data-signup-date -> 2026-01-15
//          still a string: string
//          writing dataset created the attribute: 2026-07-29
//          every data key: userId, signupDate, lastSeen
//          after delete, attribute present? false
//          a key that was never set: undefined

// ---- ANSWER ----
// dataset is a live camelCase view of the data-* attributes - read, write and delete through it.
