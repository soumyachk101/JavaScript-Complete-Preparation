/* =============================================================
   07-Arrays / 05-reduce / Q15
   ============================================================= */

// ---- QUESTION ----
// How can reduce() flatten a nested array by one level, and why is flat() better?

// ---- BEKKHA (Bangla) ----
// Accumulator hisebe [] niye protita inner array concat kore dile flat hoye jay.
// Kintu concat protibar NOTUN array banay - boro data-te eta slow (O(n^2)).
// Tar cheye push(...currentGroup) kora onek fast, karon eki array-te add hoy.
// Aslei flat() use koro - built-in, porishkar ar optimised.

// ---- CODE ----
const classGroups = [["Riya", "Arnab"], ["Sneha"], ["Bikash", "Tapas"]];

const flatWithConcat = classGroups.reduce(function (collected, currentGroup) {
  return collected.concat(currentGroup);
}, []);

const flatWithPush = classGroups.reduce(function (collected, currentGroup) {
  collected.push(...currentGroup);
  return collected;
}, []);

console.log("concat diye ->", flatWithConcat);
console.log("push diye ->", flatWithPush);
console.log("flat() diye ->", classGroups.flat());

// ---- OUTPUT ----
// concat diye -> [ 'Riya', 'Arnab', 'Sneha', 'Bikash', 'Tapas' ]
// push diye -> [ 'Riya', 'Arnab', 'Sneha', 'Bikash', 'Tapas' ]
// flat() diye -> [ 'Riya', 'Arnab', 'Sneha', 'Bikash', 'Tapas' ]

// ---- UTTOR (short answer) ----
// reduce + concat flat kore kintu slow; push spread faster, ar flat() sob-cheye bhalo.
