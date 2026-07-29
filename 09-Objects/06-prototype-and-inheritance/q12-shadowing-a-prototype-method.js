/* =============================================================
   09-Objects / 06-prototype-and-inheritance / Q12
   ============================================================= */

// ---- QUESTION ----
// What happens when an instance defines a property that already exists on its prototype?

// ---- EXPLANATION ----
// Assigning to an instance never modifies the prototype; it creates an OWN property
// that hides, or shadows, the inherited one for that instance only.
// Every other instance keeps seeing the prototype version.
// Delete the own property and the inherited one becomes visible again.
// Common trap: people assume the assignment updated the shared method for everyone,
// which is why "it works on one object but not the others" bugs appear.

// ---- CODE ----
function NotificationSender() {}
NotificationSender.prototype.send = function () {
  return "sent by the shared method";
};

const emailSender = new NotificationSender();
const smsSender = new NotificationSender();

console.log("email before shadowing:", emailSender.send());

emailSender.send = function () {
  return "sent by the instance method";
};

console.log("email after shadowing:", emailSender.send());
console.log("sms is unaffected:", smsSender.send());
console.log("email has own send:", emailSender.hasOwnProperty("send"));
console.log("prototype method is untouched:", NotificationSender.prototype.send.call(emailSender));

delete emailSender.send;
console.log("email after deleting the own method:", emailSender.send());

// ---- OUTPUT ----
// email before shadowing: sent by the shared method
// email after shadowing: sent by the instance method
// sms is unaffected: sent by the shared method
// email has own send: true
// prototype method is untouched: sent by the shared method
// email after deleting the own method: sent by the shared method

// ---- ANSWER ----
// The instance gets its own property that shadows the prototype one for that object
// alone; deleting it restores the inherited behaviour.
