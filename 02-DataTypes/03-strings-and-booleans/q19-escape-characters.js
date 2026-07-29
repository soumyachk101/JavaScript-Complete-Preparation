/* =============================================================
   02-DataTypes / 03-strings-and-booleans / Q19
   ============================================================= */

// ---- QUESTION ----
// What are escape sequences and which ones matter day to day?

// ---- EXPLANATION ----
// A backslash tells JavaScript that the next character is special: \n is a new
// line, \t a tab, \" and \' let you keep a quote inside a matching quoted
// string, and \\ produces one literal backslash.
// Windows file paths are the classic trap - "C:\new" secretly contains a
// newline unless you double the backslashes.

// ---- CODE ----
console.log("line one\nline two");
console.log("name:\tSoumya");
console.log("She said \"hello\" loudly");
console.log('It\'s fine');
console.log("one backslash: \\");

const brokenPath = "C:\new\table.txt";
const correctPath = "C:\\new\\table.txt";
console.log("broken path length:", brokenPath.length);
console.log("correct path:", correctPath);

// ---- OUTPUT ----
// line one
// line two
// name:	Soumya
// She said "hello" loudly
// It's fine
// one backslash: \
// broken path length: 14
// correct path: C:\new\table.txt

// ---- ANSWER ----
// A backslash marks a special character: \n, \t, \" , \' and \\ - and Windows
// paths need doubled backslashes.
