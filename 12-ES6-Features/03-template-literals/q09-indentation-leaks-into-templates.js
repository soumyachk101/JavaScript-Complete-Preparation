/* =============================================================
   12-ES6-Features / 03-template-literals / Q09
   ============================================================= */

// ---- QUESTION ----
// Why does a multi-line template written inside an indented function pick up
// unwanted leading spaces, and how do you avoid it?

// ---- EXPLANATION ----
// A template literal keeps every character between the backticks, and the code
// indentation in front of each line is part of that text.
// So a template nested two levels deep silently gains eight spaces per line
// plus a leading and trailing newline, which breaks anything whitespace
// sensitive such as Markdown, YAML or a diff of expected output.
// The trap is that the damage is invisible on screen; JSON.stringify reveals it.
// Fix it by building an array of single-line templates and joining with "\n",
// or by trimming each line before joining.

// ---- CODE ----
function buildCardLeaky(title) {
  return `
    Title: ${title}
    Status: active
  `;
}

function buildCardClean(title) {
  const lines = [`Title: ${title}`, "Status: active"];
  return lines.join("\n");
}

function buildCardTrimmed(title) {
  return `
    Title: ${title}
    Status: active
  `.trim().split("\n").map((line) => line.trim()).join("\n");
}

console.log("leaky :", JSON.stringify(buildCardLeaky("Report")));
console.log("clean :", JSON.stringify(buildCardClean("Report")));
console.log("trimmed:", JSON.stringify(buildCardTrimmed("Report")));

// ---- OUTPUT ----
// leaky : "\n    Title: Report\n    Status: active\n  "
// clean : "Title: Report\nStatus: active"
// trimmed: "Title: Report\nStatus: active"

// ---- ANSWER ----
// The source indentation becomes part of the string; build the lines separately
// and join them with "\n", or trim each line, to keep the output clean.
