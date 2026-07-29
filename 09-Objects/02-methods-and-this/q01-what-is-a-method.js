/* =============================================================
   09-Objects / 02-methods-and-this / Q01
   ============================================================= */

// ---- QUESTION ----
// What is a method, and how is it different from a normal property?

// ---- BEKKHA (Bangla) ----
// Property-r value jodi function hoy, take method bola hoy. Ar kono jadu nei.
// Method call korte hole bracket lagbe: obj.method(). Bracket na dile function-tai
// return hobe, tar result noy - ei ta notun der khub common bhul.
// Method object-er nijer data niye kaj kore, tai code ek jaygay guchano thake.

// ---- CODE ----
const calculatorTool = {
  brandName: "CasioClone",
  addNumbers: function (firstNumber, secondNumber) {
    return firstNumber + secondNumber;
  },
};

console.log("normal property =", calculatorTool.brandName);
console.log("method call =", calculatorTool.addNumbers(4, 6));
console.log("bracket chara =", typeof calculatorTool.addNumbers);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Function value wala property-i method; call korte bracket () lagbe.
