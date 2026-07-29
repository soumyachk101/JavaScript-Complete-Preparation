/* =============================================================
   10-DOM / 08-forms-and-practice / Q06
   ============================================================= */

// ---- QUESTION ----
// What do `.value`, `.selectedIndex` and `.options` give you on a `<select>`?

// ---- EXPLANATION ----
// `.value` is the `value` attribute of the chosen option — usually a code
// like "jp", not the text the user sees.
// `.selectedIndex` is its position, starting at 0, and -1 when nothing is chosen.
// `.options` is a live collection of every `<option>`, so
// `select.options[select.selectedIndex].text` gets the visible label.
// Setting `.value` to a code that no option has quietly leaves the select unchanged.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const countrySelectElement = document.getElementById("countrySelect");

  console.log("options:", countrySelectElement.options.length);
  console.log("value:", countrySelectElement.value);
  console.log("selectedIndex:", countrySelectElement.selectedIndex);

  countrySelectElement.addEventListener("change", function (changeEvent) {
    const chosenOption = changeEvent.target.options[changeEvent.target.selectedIndex];
    console.log("picked:", chosenOption.value, "->", chosenOption.text);
    document.getElementById("outputBox").textContent = "Country: " + chosenOption.text;
  });

  countrySelectElement.value = "jp";
  countrySelectElement.dispatchEvent(new Event("change"));
}

// ---- OUTPUT ----
// Browser: the country select jumps to Japan and #outputBox shows "Country: Japan".
// Console: options: 4
//          value: in
//          selectedIndex: 0
//          picked: jp -> Japan

// ---- ANSWER ----
// `.value` is the option's code, `.selectedIndex` its position, `.options[i].text` its label.
