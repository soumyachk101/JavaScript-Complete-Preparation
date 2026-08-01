/* =============================================================
   15-Classes-OOP / 06-encapsulation-and-private / Q13
   ============================================================= */

// ---- QUESTION ----
// How does Object.freeze stop code from bolting new properties onto an
// instance?

// ---- EXPLANATION ----
// Object.freeze(instance) locks the object's own set of properties -> no new
// property can be added, no existing one can be removed, and no existing
// one's value can be reassigned.
// This is a different kind of protection from # privacy: freeze does not
// hide anything, it just makes the object's public shape and values fixed
// once frozen.
// The trap is assuming freeze also protects nested objects -> it is shallow,
// covered again in the next lesson.

// ---- CODE ----
class Configuration {
  constructor(settingName, settingValue) {
    this.settingName = settingName;
    this.settingValue = settingValue;
    Object.freeze(this);
  }
}

const config = new Configuration("theme", "dark");

config.extraSetting = "should not be added";
console.log("adding a new property is silently ignored:", config.extraSetting);

config.settingValue = "light";
console.log("changing an existing property is also ignored:", config.settingValue);

console.log("object is frozen:", Object.isFrozen(config));

// ---- OUTPUT ----
// adding a new property is silently ignored: undefined
// changing an existing property is also ignored: dark
// object is frozen: true

// ---- ANSWER ----
// Object.freeze locks an instance's own properties, blocking new additions
// and any changes to existing values.
