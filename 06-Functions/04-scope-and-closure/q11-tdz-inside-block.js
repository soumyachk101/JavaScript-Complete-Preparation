/* =============================================================
   06-Functions / 04-scope-and-closure / Q11
   ============================================================= */

// ---- QUESTION ----
// Inside a block, why does reading a name fail with a TDZ error even though an outer variable with the same name exists?

// ---- BEKKHA (Bangla) ----
// Block er bhitor let/const diye kono naam declare korlei oi naam pura block er jonno block e "reserve" hoye jay.
// Tai declaration line er ager code e oi naam porle engine bairer variable e jay na - TDZ error dey.
// Karon shadow already toiri, shudhu value ekhono set hoy ni.
// Common bug: block er suru te bairer config read korar chesta, ar niche same naam e ekta local const rakha -> hothat crash.
// Fix: bhitorer variable er alada naam dao, ba declaration ta block er ekdom upore rakho.

// ---- CODE ----
const cityName = "Kolkata";
console.log("outer cityName before block ->", cityName);

{
  try {
    console.log(cityName);
  } catch (error) {
    console.log("inside block TDZ ->", error.message);
  }

  const cityName = "Delhi";
  console.log("after inner declaration ->", cityName);
}

console.log("outside block again ->", cityName);

function loadConfig() {
  const appMode = "production";

  function readTooEarly() {
    try {
      console.log(appMode);
    } catch (error) {
      console.log("function-level TDZ ->", error.message);
    }
    const appMode = "debug";
    console.log("local appMode ->", appMode);
  }

  readTooEarly();
  console.log("outer appMode still ->", appMode);
}

loadConfig();

// ---- OUTPUT ----
// outer cityName before block -> Kolkata
// inside block TDZ -> Cannot access 'cityName' before initialization
// after inner declaration -> Delhi
// outside block again -> Kolkata
// function-level TDZ -> Cannot access 'appMode' before initialization
// local appMode -> debug
// outer appMode still -> production

// ---- UTTOR (short answer) ----
// Block e let/const naam declare korlei pura block e sei naam reserve, tai age porle bairer ta na peye TDZ error hoy.
