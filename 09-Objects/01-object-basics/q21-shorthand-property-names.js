/* =============================================================
   09-Objects / 01-object-basics / Q21
   ============================================================= */

// ---- QUESTION ----
// What is object shorthand property syntax and when can you use it?

// ---- EXPLANATION ----
// If the key's name and the variable's name are identical, you can write
// {name} instead of {name: name}. This is ES6 shorthand.
// It only works when the two names are exactly the same. If they differ,
// you need the older style.
// When returning an object from a function, this syntax makes the code much shorter.

// ---- CODE ----
const productName = "Mouse";
const productPrice = 450;
const stockCount = 12;

const longWay = { productName: productName, productPrice: productPrice };
const shortWay = { productName, productPrice, stockCount };

console.log("old style =", longWay);
console.log("shorthand    =", shortWay);
console.log("you can mix them too =", { productName, discount: 10 });

// ---- OUTPUT ----
// old style = { productName: 'Mouse', productPrice: 450 }
// shorthand    = { productName: 'Mouse', productPrice: 450, stockCount: 12 }
// you can mix them too = { productName: 'Mouse', discount: 10 }

// ---- ANSWER ----
// When the key and variable name match, {name} becomes shorthand for {name: name}.
