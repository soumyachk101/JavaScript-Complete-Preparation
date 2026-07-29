/* =============================================================
   09-Objects / 02-methods-and-this / Q10
   ============================================================= */

// ---- QUESTION ----
// How does bind() permanently fix `this` for a detached method?

// ---- BEKKHA (Bangla) ----
// fn.bind(obj) purono function-take change kore na, ekta NOTUN function ferot dey
// jar this chirokal-er jonno obj-te atke gache.
// Tai callback bhabe pathaleo this thik thake. Original function ekdom age-r motoi thake.
// Ar bind kora function-ke abar bind korle-o prothom bind-i jite jay.

// ---- CODE ----
const notificationService = {
  channelName: "email",
  send() {
    return "pathano holo via " + this.channelName;
  },
};

const brokenSender = notificationService.send;
console.log("bind chara =", brokenSender());

const boundSender = notificationService.send.bind(notificationService);
console.log("bind korar por =", boundSender());
console.log("original bodlay ni ->", notificationService.send === boundSender);

const reBound = boundSender.bind({ channelName: "sms" });
console.log("abar bind korle =", reBound());

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// bind notun function dey jar this fixed; original function bodlay na.
