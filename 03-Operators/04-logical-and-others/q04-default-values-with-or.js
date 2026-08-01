/* =============================================================
   03-Operators / 04-logical-and-others / Q04
   ============================================================= */

// ---- QUESTION ----
// How does || supply a default value, and when is that correct?

// ---- EXPLANATION ----
// "value || fallback" returns the fallback whenever value is FALSY - that is 0,
// "", false, null, undefined and NaN.
// This is correct when every falsy value really is invalid, for example an empty
// search term or a blank display name.
// It is wrong whenever 0, "" or false is a legitimate value, which is most
// configuration and numeric data.
// Chained || defaults evaluate left to right and stop at the first truthy value.

// ---- CODE ----
function greetUser(nameFromInput) {
  return "Hello, " + (nameFromInput || "guest");
}
console.log(greetUser("Ada"));
console.log(greetUser(""));
console.log(greetUser(undefined));

// Chaining picks the first truthy source.
const inlineTitle = "";
const documentTitle = null;
const defaultTitle = "Untitled";
console.log("resolved title:", inlineTitle || documentTitle || defaultTitle);

// Where || is the wrong tool.
const chartSettings = { minimumValue: 0, showLegend: false, label: "" };
console.log("minimum with ||:", chartSettings.minimumValue || 10);
console.log("minimum with ??:", chartSettings.minimumValue ?? 10);
console.log("legend with ||  :", chartSettings.showLegend || true);
console.log("legend with ??  :", chartSettings.showLegend ?? true);

// A truthy-but-empty-looking value still passes.
console.log('"0" || "fallback":', "0" || "fallback");
console.log("[] || 'fallback' :", [] || "fallback");

// ---- OUTPUT ----
// Hello, Ada
// Hello, guest
// Hello, guest
// resolved title: Untitled
// minimum with ||: 10
// minimum with ??: 0
// legend with ||  : true
// legend with ??  : false
// "0" || "fallback": 0
// [] || 'fallback' : []

// ---- ANSWER ----
// || substitutes the fallback for any falsy value, which is right for blank
// strings but wrong whenever 0 or false is meaningful.
