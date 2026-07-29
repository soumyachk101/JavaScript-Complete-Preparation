/* =============================================================
   10-DOM / 08-forms-and-practice / Q26
   ============================================================= */

// ---- QUESTION ----
// PRACTICE: On submit, validate the form, build one object from FormData,
// and render a summary card into #formSummary.

// ---- EXPLANATION ----
// This puts the whole folder together: preventDefault, inline errors,
// FormData, `Object.fromEntries`, `getAll` for the multi-select, and building
// nodes instead of pasting HTML strings.
// Validate FIRST and return early — never render a card from a broken form.
// `Object.fromEntries` handles the single-value fields; `getAll("skills")`
// rescues the repeated one, and `.checked` covers the checkbox FormData omits.
// The card is built with createElement + textContent, so user text stays text.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const demoFormElement = document.getElementById("demoForm");
  const formSummaryElement = document.getElementById("formSummary");

  demoFormElement.addEventListener("submit", function (submitEvent) {
    submitEvent.preventDefault();
    document.querySelectorAll(".error-message").forEach(function (errorSpan) { errorSpan.textContent = ""; });

    const submittedData = new FormData(demoFormElement);
    const profile = Object.fromEntries(submittedData);
    profile.skills = submittedData.getAll("skills");
    profile.age = Number(profile.age);
    profile.acceptedTerms = document.getElementById("termsCheckbox").checked;

    if (!profile.userName || !profile.userName.trim()) {
      document.getElementById("userNameError").textContent = "Name is required.";
      return;
    }
    if (!profile.acceptedTerms) {
      document.getElementById("termsError").textContent = "Please accept the terms.";
      return;
    }

    console.log("profile object:", profile);

    formSummaryElement.textContent = "";
    const cardHeading = document.createElement("h3");
    cardHeading.textContent = profile.userName + " (" + profile.plan + ")";
    formSummaryElement.appendChild(cardHeading);

    [["Email", profile.email], ["Age", profile.age], ["Country", profile.country],
     ["Skills", profile.skills.join(", ") || "none"]].forEach(function (labelAndValue) {
      const detailLine = document.createElement("p");
      detailLine.textContent = labelAndValue[0] + ": " + labelAndValue[1];
      formSummaryElement.appendChild(detailLine);
    });
  });

  document.getElementById("termsCheckbox").checked = true;
  document.getElementById("skillsSelect").options[2].selected = true;
  demoFormElement.requestSubmit();
}

// ---- OUTPUT ----
// Browser: a summary card appears under the form -
//          "Ada (basic)", then Email, Age, Country and Skills lines.
// Console: profile object: { userName: 'Ada', email: 'ada@example.com', age: 30,
//                            bio: 'Loves the DOM.', country: 'in', plan: 'basic',
//                            terms: 'yes', skills: [ 'js' ], acceptedTerms: true }

// ---- ANSWER ----
// Validate, then `Object.fromEntries` + `getAll` into one object, then build the card with createElement.
