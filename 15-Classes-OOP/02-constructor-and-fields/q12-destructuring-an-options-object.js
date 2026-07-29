/* =============================================================
   15-Classes-OOP / 02-constructor-and-fields / Q12
   ============================================================= */

// ---- QUESTION ----
// How does taking a single options object make a long constructor readable?

// ---- EXPLANATION ----
// With five positional parameters the caller must remember the order and pass
// undefined for the ones it skips.
// Destructuring one options object lets the caller name only what it needs, in any
// order, and defaults still apply.
// The trap is forgetting `= {}` on the parameter -> calling with no argument then
// throws while trying to destructure undefined.

// ---- CODE ----
class NotificationSetting {
  constructor({ channelName = "email", isEnabled = true, retryLimit = 3 } = {}) {
    this.channelName = channelName;
    this.isEnabled = isEnabled;
    this.retryLimit = retryLimit;
  }
}

const defaultSetting = new NotificationSetting();
const smsSetting = new NotificationSetting({ retryLimit: 5, channelName: "sms" });

console.log("defaults:", defaultSetting.channelName, defaultSetting.isEnabled, defaultSetting.retryLimit);
console.log("named arguments in any order:", smsSetting.channelName, smsSetting.retryLimit);

class WithoutEmptyDefault {
  constructor({ channelName }) {
    this.channelName = channelName;
  }
}

try {
  const brokenSetting = new WithoutEmptyDefault();
  console.log("never reached:", brokenSetting.channelName);
} catch (destructuringError) {
  console.log("missing `= {}` gives:", destructuringError.constructor.name);
}

// ---- OUTPUT ----
// defaults: email true 3
// named arguments in any order: sms 5
// missing `= {}` gives: TypeError

// ---- ANSWER ----
// An options object with destructuring and `= {}` gives named, order-free,
// optional constructor arguments.
