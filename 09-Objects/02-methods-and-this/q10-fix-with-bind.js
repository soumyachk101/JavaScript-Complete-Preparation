/* =============================================================
   09-Objects / 02-methods-and-this / Q10
   ============================================================= */

// ---- QUESTION ----
// How does bind() permanently fix `this` for a detached method?

// ---- EXPLANATION ----
// fn.bind(obj) doesn't change the original function, it returns a NEW
// function whose this is permanently locked to obj.
// So even when passed as a callback, this stays correct. The original
// function remains exactly as it was.
// Also, binding an already-bound function again — the first bind still wins.

// ---- CODE ----
const notificationService = {
  channelName: "email",
  send() {
    return "sent via " + this.channelName;
  },
};

const brokenSender = notificationService.send;
console.log("without bind =", brokenSender());

const boundSender = notificationService.send.bind(notificationService);
console.log("after bind =", boundSender());
console.log("original wasn't changed ->", notificationService.send === boundSender);

const reBound = boundSender.bind({ channelName: "sms" });
console.log("binding again =", reBound());

// ---- OUTPUT ----
// without bind = sent via undefined
// after bind = sent via email
// original wasn't changed -> false
// binding again = sent via email

// ---- ANSWER ----
// bind gives a new function with a fixed this; the original function isn't changed.
