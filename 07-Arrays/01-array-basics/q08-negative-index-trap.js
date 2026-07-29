/* =============================================================
   07-Arrays / 01-array-basics / Q08
   ============================================================= */

// ---- QUESTION ----
// Show that arrayName[-1] does NOT return the last element in JavaScript the way
// it does in Python, and explain what -1 actually becomes.

// ---- BEKKHA (Bangla) ----
// Python-e list[-1] mane shesh element, kintu JavaScript-e eta kaj kore na.
// Karon array ekta object, ar object-er key shob somoy string - tai -1 hoye jay "-1"
// naam-er ekta normal property, index noy.
// Prothom bar porle undefined pabe; ar chaile tumi seta set-o korte paro,
// kintu tokhon-o length bare na - proman je eta index hisebe count hocche na.
// Trap: Python theke asha student ei jaygay shob theke beshi atke jay.

// ---- CODE ----
const temperatureLog = [30, 32, 29];

console.log("temperatureLog[-1] ->", temperatureLog[-1]);

temperatureLog[-1] = 999;
console.log("after setting -1 ->", temperatureLog[-1]);
console.log("length after setting -1 ->", temperatureLog.length);
console.log("array printed ->", temperatureLog);
console.log("keys of array ->", Object.keys(temperatureLog));

// ---- OUTPUT ----
// temperatureLog[-1] -> undefined
// after setting -1 -> 999
// length after setting -1 -> 3
// array printed -> [ 30, 32, 29, '-1': 999 ]
// keys of array -> [ '0', '1', '2', '-1' ]

// ---- UTTOR (short answer) ----
// JS-e array[-1] shesh element noy, eta "-1" naam-er normal property.
// Set korleo length bare na.
