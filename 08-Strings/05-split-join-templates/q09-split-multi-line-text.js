/* =============================================================
   08-Strings / 05-split-join-templates / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you split a block of multi-line text into an array of lines?

// ---- BEKKHA (Bangla) ----
// "\n" holo newline character, tai split("\n") diye line-er array pai.
// Text-er shesh-e ekta newline thakle sheshe ekta empty line ase - trap.
// Sheita saraate filter diye khali line bad dewa jay.
// Line count debug korar somoy ei empty line-tai bhul hisab dey.

// ---- CODE ----
const noteBlock = "line one\nline two\nline three\n";
const rawLines = noteBlock.split("\n");
const usefulLines = rawLines.filter((line) => line !== "");

console.log("raw lines       :", JSON.stringify(rawLines));
console.log("raw count       :", rawLines.length);
console.log("khali bad diye  :", JSON.stringify(usefulLines));
console.log("useful count    :", usefulLines.length);

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// split("\n") line-er array dey; sheshe newline thakle ekta khali element ase, filter kore felun.
