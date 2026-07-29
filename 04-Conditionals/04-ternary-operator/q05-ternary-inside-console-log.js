/* =============================================================
   04-Conditionals / 04-ternary-operator / Q05
   ============================================================= */

// ---- QUESTION ----
// Can a ternary be written directly inside console.log without storing it in a
// variable first?

// ---- EXPLANATION ----
// Yes, because console.log takes an expression as an argument.
// The ternary is evaluated to a value first, then that value gets printed.
// No extra variable needs to be created, keeping the code short.
// But if it's needed more than once, store it in a variable instead of repeating it.

// ---- CODE ----
const temperatureCelsius = 38;
console.log("temperatureCelsius =", temperatureCelsius);

console.log("Weather:", temperatureCelsius > 35 ? "very hot" : "normal");
console.log("Advice:", temperatureCelsius > 35 ? "stay indoors" : "you can go out");

const batteryPercent = 15;
console.log("Battery:", batteryPercent < 20 ? "low, please charge" : "ok");

// ---- OUTPUT ----
// temperatureCelsius = 38
// Weather: very hot
// Advice: stay indoors
// Battery: low, please charge

// ---- ANSWER ----
// Yes, a ternary can be written directly inside console.log, because it's an expression.
// If it's needed more than once, it's better to store it in a variable.
