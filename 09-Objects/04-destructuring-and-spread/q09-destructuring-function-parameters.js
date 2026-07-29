/* =============================================================
   09-Objects / 04-destructuring-and-spread / Q09
   ============================================================= */

// ---- QUESTION ----
// Why destructure a function parameter instead of accepting positional arguments?

// ---- EXPLANATION ----
// Writing the pattern directly in the parameter list turns the call into named
// arguments: the caller passes one object and order stops mattering.
// It also documents, in the signature itself, exactly which keys are used.
// Common trap: a parameter pattern with no default explodes when the function is
// called with nothing, because it tries to destructure undefined.

// ---- CODE ----
function describeProduct({ productName, price, currency = "INR" }) {
  return productName + " costs " + price + " " + currency;
}

console.log(describeProduct({ productName: "Keyboard", price: 1200 }));

// Key order in the call does not matter at all.
console.log(describeProduct({ price: 45000, currency: "USD", productName: "Camera" }));

// Extra keys are simply ignored.
console.log(describeProduct({ productName: "Mouse", price: 500, warranty: "1y" }));

// Calling with no argument tries to destructure undefined.
try {
  console.log(describeProduct());
} catch (error) {
  console.log("caught:", error.message);
}

// ---- OUTPUT ----
// Keyboard costs 1200 INR
// Camera costs 45000 USD
// Mouse costs 500 INR
// caught: Cannot destructure property 'productName' of 'undefined' as it is undefined.

// ---- ANSWER ----
// It gives order-independent named arguments and self-documents the used keys,
// but without a parameter default an empty call throws a TypeError.
