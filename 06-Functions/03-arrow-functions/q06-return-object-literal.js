/* =============================================================
   06-Functions / 03-arrow-functions / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you return an object literal directly from an arrow function, and why does it need extra parentheses?

// ---- BEKKHA (Bangla) ----
// `=>` er por `{` dekhle JavaScript seta function BODY dhore ney, object noy.
// Tai `(userName) => { userName: userName }` object return kore na -- undefined dey.
// Solution: object ke parentheses e mure dao -> `(userName) => ({ userName: userName })`.
// Common bug: eta arrow function er sobcheye popular bug, especially map() er bhitore.
// Mone rakho: object return korte hole parens wrap koro, ba braces + explicit return use koro.

// ---- CODE ----
// ek key hole silent bug: label statement hoye jay, undefined return kore
const brokenUserMaker = (userName) => { userName: userName };
const fixedUserMaker = (userName, userAge) => ({ userName: userName, userAge: userAge });
const longFormUserMaker = (userName, userAge) => {
  return { userName: userName, userAge: userAge };
};

console.log("broken version:", brokenUserMaker("Soumya"));
console.log("fixed with parens:", fixedUserMaker("Soumya", 22));
console.log("long form:", longFormUserMaker("Soumya", 22));

// duita key dile silent bug o thake na, shorasori SyntaxError ashe
try {
  eval('const twoKeyBroken = (userName, userAge) => { userName: userName, userAge: userAge };');
} catch (err) {
  console.log("two keys without parens:", err.name);
}

const nameList = ["pen", "book"];
console.log("map without parens:", nameList.map((itemName) => { itemName: itemName }));
console.log("map with parens:", nameList.map((itemName) => ({ itemName: itemName })));

// ---- OUTPUT ----
// broken version: undefined
// fixed with parens: { userName: 'Soumya', userAge: 22 }
// long form: { userName: 'Soumya', userAge: 22 }
// two keys without parens: SyntaxError
// map without parens: [ undefined, undefined ]
// map with parens: [ { itemName: 'pen' }, { itemName: 'book' } ]

// ---- UTTOR (short answer) ----
// Object literal return korte hole parens diye wrap koro: `=> ({ key: value })`.
// Na hole `{` ke body dhore neya hoy ar undefined return hoy.
