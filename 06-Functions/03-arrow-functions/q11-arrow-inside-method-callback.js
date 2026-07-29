/* =============================================================
   06-Functions / 03-arrow-functions / Q11
   ============================================================= */

// ---- QUESTION ----
// Why does an arrow function work perfectly as a callback inside a normal object method (for example inside forEach or setTimeout)?

// ---- BEKKHA (Bangla) ----
// Method ta normal function, tai call korar shomoy `this` thik moto oi object hoy.
// Oi method er bhitorer arrow callback nijer `this` banay na, method er `this` tai use kore.
// Ei karone forEach ba setTimeout er bhitore object er property thik moto pawa jay.
// Common bug: callback e `function` keyword use korle `this` harey jay (undefined ba global) --
// ager dine loge `const self = this;` ba `.bind(this)` korte hoto, ekhon arrow ei kaj kore dey.

// ---- CODE ----
const studyTeam = {
  teamName: "Blue Tigers",
  memberList: ["Soumya", "Rahul"],
  listWithArrow() {
    this.memberList.forEach((memberName) => {
      console.log("arrow callback:", this.teamName, "->", memberName);
    });
  },
  listWithNormal() {
    this.memberList.forEach(function (memberName) {
      console.log("normal callback:", this && this.teamName, "->", memberName);
    });
  },
  delayedGreet() {
    setTimeout(() => {
      console.log("setTimeout arrow sees teamName:", this.teamName);
    }, 0);
  },
};

studyTeam.listWithArrow();
studyTeam.listWithNormal();
studyTeam.delayedGreet();
console.log("sync code finished");

// ---- OUTPUT ----
// arrow callback: Blue Tigers -> Soumya
// arrow callback: Blue Tigers -> Rahul
// normal callback: undefined -> Soumya
// normal callback: undefined -> Rahul
// sync code finished
// setTimeout arrow sees teamName: Blue Tigers

// ---- UTTOR (short answer) ----
// Normal method er bhitore arrow callback outer `this` tai paye, tai object property thik ashe.
// Ei jonno forEach/setTimeout callback e arrow function best choice.
