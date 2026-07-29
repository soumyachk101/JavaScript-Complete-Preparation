/* =============================================================
   05-Loops / 04-break-continue / Q01
   ============================================================= */

// ---- QUESTION ----
// What does `break` do inside a loop?

// ---- BEKKHA (Bangla) ----
// Loop-ke sathe sathe purota thamiye dey. Baki iteration cholé na, ar
// break-er niche-r line gulo-o oi iteration-e cholé na.
// Loop-er PORER code kintu cholé.

// ---- CODE ----
const numberList = [4, 8, 15, 16, 23, 42];

for (let index = 0; index < numberList.length; index++) {
  const currentNumber = numberList[index];

  if (currentNumber > 10) {
    console.log("10-er boro paoa gelo:", currentNumber, "- loop thamlam");
    break;
  }

  console.log("dekhchi:", currentNumber);
}

console.log("loop-er porer code cholé");

// ---- OUTPUT ----
// dekhchi: 4
// dekhchi: 8
// 10-er boro paoa gelo: 15 - loop thamlam
// loop-er porer code cholé

// ---- UTTOR (short answer) ----
// break puro loop thamay, ar loop-er porer line theke code cholte thake.
