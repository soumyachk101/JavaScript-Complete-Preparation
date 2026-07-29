/* =============================================================
   04-Conditionals / 04-ternary-operator / Q05
   ============================================================= */

// ---- QUESTION ----
// Can a ternary be written directly inside console.log without storing it in a
// variable first?

// ---- BEKKHA (Bangla) ----
// Ha, karon console.log argument hisebe expression ney.
// Ternary evaluate hoye ekta value hoy, tarpor sheta print hoy.
// Extra variable banano lage na, code choto thake.
// Kintu ekbar-er beshi lagle variable-e rakho, na hole repeat hobe.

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

// ---- UTTOR (short answer) ----
// Ha, ternary console.log-er bhitore direct lekha jay, karon eta expression.
// Ekadhikbar lagle variable-e rakhai bhalo.
