/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q12
   ============================================================= */

// ---- QUESTION ----
// What happens if you declare the same variable name twice with var, and what
// happens with let?

// ---- EXPLANATION ----
// var silently lets you redeclare the same name - the second declaration just
// overwrites the first and JavaScript says nothing. In a long file that means
// you can destroy a variable you forgot about.
// let and const throw a SyntaxError instead, which is exactly what you want:
// the mistake is caught before the code runs.

// ---- CODE ----
var userName = "Soumya";
var userName = "Rahul";           // no error, silently overwritten

console.log("userName after redeclaration with var:", userName);

// With let this would be a SyntaxError, so it is only shown as a comment:
// let cityName = "Kolkata";
// let cityName = "Delhi";        // SyntaxError: Identifier 'cityName' has already been declared

console.log("let and const would refuse this at parse time");

// ---- OUTPUT ----
// userName after redeclaration with var: Rahul
// let and const would refuse this at parse time

// ---- ANSWER ----
// var allows silent redeclaration; let and const throw a SyntaxError.
