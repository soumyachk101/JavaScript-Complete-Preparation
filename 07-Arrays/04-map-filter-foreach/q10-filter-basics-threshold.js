/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you use filter() to keep only the products priced above 100?

// ---- BEKKHA (Bangla) ----
// filter() protita element-er jonno callback chalay ar callback true dile
// sei element notun array-te rakhe, false dile bad dey.
// Element-ta bodlay na - shudhu select/reject hoy.
// Output-er length input-er cheye kom ba soman hote pare.

// ---- CODE ----
const productPrices = [45, 150, 99, 320, 100];

const costlyProducts = productPrices.filter(function (currentPrice) {
  return currentPrice > 100;
});

console.log("shob price ->", productPrices);
console.log("100 er beshi ->", costlyProducts);
console.log("koyta bad porlo ->", productPrices.length - costlyProducts.length);

// ---- OUTPUT ----
// shob price -> [ 45, 150, 99, 320, 100 ]
// 100 er beshi -> [ 150, 320 ]
// koyta bad porlo -> 3

// ---- UTTOR (short answer) ----
// filter() callback true dile element rakhe, false dile bad dey.
