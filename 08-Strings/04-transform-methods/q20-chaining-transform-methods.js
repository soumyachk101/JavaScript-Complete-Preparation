/* =============================================================
   08-Strings / 04-transform-methods / Q20
   ============================================================= */

// ---- QUESTION ----
// Why can string methods be chained one after another, and why does the
// ORDER of the chain change the result?

// ---- EXPLANATION ----
// Every string method returns a new string, so the next method in the chain
// simply runs on that fresh value — this is what makes chaining possible.
// Order matters because each step sees only what the previous step produced.
// Trimming after replacing spaces, for example, has nothing left to trim.
// Trap: a long chain is hard to debug; print the intermediate values when a
// result surprises you instead of staring at the whole line.

// ---- CODE ----
const rawUserName = "   Priya SHARMA   ";

const cleanedHandle = rawUserName.trim().toLowerCase().replaceAll(" ", ".");
console.log("chained result ->", cleanedHandle);

console.log("step 1 trim      ->", JSON.stringify(rawUserName.trim()));
console.log("step 2 lowercase ->", JSON.stringify(rawUserName.trim().toLowerCase()));
console.log("step 3 dots      ->", JSON.stringify(cleanedHandle));

const wrongOrder = rawUserName.replaceAll(" ", ".").trim().toLowerCase();
console.log("wrong order    ->", JSON.stringify(wrongOrder));
console.log("same result    ->", wrongOrder === cleanedHandle);

// ---- OUTPUT ----
// chained result -> priya.sharma
// step 1 trim      -> "Priya SHARMA"
// step 2 lowercase -> "priya sharma"
// step 3 dots      -> "priya.sharma"
// wrong order    -> "...priya.sharma..."
// same result    -> false

// ---- ANSWER ----
// Chaining works because each method returns a new string; replacing spaces
// before trimming leaves the padding behind as dots.
