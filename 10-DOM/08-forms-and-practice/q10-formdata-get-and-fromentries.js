/* =============================================================
   10-DOM / 08-forms-and-practice / Q10
   ============================================================= */

// ---- QUESTION ----
// What are `.get`, `.getAll`, `.has` and `Object.fromEntries` on a FormData?

// ---- EXPLANATION ----
// `.get(name)` returns the first value for that name, or null if missing.
// `.getAll(name)` returns an array — the only correct choice when one name
// repeats, like a multi-select or a set of checkboxes.
// `.has(name)` tells you whether the field was submitted at all; an unticked
// checkbox makes `.has` return false.
// `Object.fromEntries(formData)` turns it into a plain object, but it keeps
// only the LAST value per name, so repeated names collapse — use `.getAll` there.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const demoFormElement = document.getElementById("demoForm");
  const skillsSelectElement = document.getElementById("skillsSelect");

  skillsSelectElement.options[1].selected = true;
  skillsSelectElement.options[2].selected = true;

  const submittedData = new FormData(demoFormElement);

  console.log("get('email'):", submittedData.get("email"));
  console.log("get('skills'):", submittedData.get("skills"));
  console.log("getAll('skills'):", submittedData.getAll("skills"));
  console.log("has('terms'):", submittedData.has("terms"));
  console.log("get('nickname'):", submittedData.get("nickname"));

  const plainObject = Object.fromEntries(submittedData);
  console.log("fromEntries skills (collapsed):", plainObject.skills);
  document.getElementById("outputBox").textContent = "Email: " + plainObject.email;
}

// ---- OUTPUT ----
// Browser: CSS and JavaScript are highlighted, #outputBox shows
//          "Email: ada@example.com".
// Console: get('email'): ada@example.com
//          get('skills'): css
//          getAll('skills'): [ 'css', 'js' ]
//          has('terms'): false
//          get('nickname'): null
//          fromEntries skills (collapsed): js

// ---- ANSWER ----
// `.get` for one value, `.getAll` for repeated names, `.has` to test presence,
// `Object.fromEntries` for a plain object that cannot hold duplicates.
