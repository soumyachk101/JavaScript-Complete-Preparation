/* =============================================================
   06-Functions / 05-this-keyword / Q21
   ============================================================= */

// ---- QUESTION ----
// What is `this` inside a setTimeout callback, and how does an arrow function change it?

// ---- BEKKHA (Bangla) ----
// setTimeout-er callback-ke timer system nijei call kore, tomar object diye noy.
// Tai normal function callback-e this outer object hoy na (Node-e eta Timeout
// object) ar this.boxName undefined ashe. Arrow function outer method theke this
// dhar kore, tai thik value pay. Mone rakho: sync line gulo age chole.

// ---- CODE ----
const timerBox = {
  boxName: "Soumya box",
  startWithNormalCallback: function () {
    setTimeout(function () {
      console.log("normal callback-e this.boxName =", this.boxName);
    }, 0);
  },
  startWithArrowCallback: function () {
    setTimeout(() => {
      console.log("arrow callback-e this.boxName =", this.boxName);
    }, 0);
  },
};

timerBox.startWithNormalCallback();
timerBox.startWithArrowCallback();
console.log("sync line age chole");

// ---- OUTPUT ----
// sync line age chole
// normal callback-e this.boxName = undefined
// arrow callback-e this.boxName = Soumya box

// ---- UTTOR (short answer) ----
// setTimeout-e normal callback this hariye fele, arrow callback outer this rakhe.
