/* =============================================================
   15-Classes-OOP / 02-constructor-and-fields / Q18
   ============================================================= */

// ---- QUESTION ----
// What happens when a constructor returns an object explicitly?

// ---- EXPLANATION ----
// A constructor normally returns the freshly built this, but an explicit object
// return replaces it entirely.
// The returned object is a plain object, so it is no longer an instance of the
// class and has none of its methods.
// The trap is doing this by accident, for example with a one-line arrow style
// habit -> the class then quietly stops working.

// ---- CODE ----
class CachedUser {
  constructor(userName) {
    this.userName = userName;
    if (CachedUser.cache.has(userName)) {
      return CachedUser.cache.get(userName);
    }
    CachedUser.cache.set(userName, this);
  }

  greet() {
    return `hello ${this.userName}`;
  }
}
CachedUser.cache = new Map();

const firstLookup = new CachedUser("Soumya");
const secondLookup = new CachedUser("Soumya");
console.log("same cached instance returned?", firstLookup === secondLookup);
console.log("still a real instance:", secondLookup instanceof CachedUser, secondLookup.greet());

class ReturnsPlainObject {
  constructor(labelText) {
    this.labelText = labelText;
    return { labelText: "replaced", isPlain: true };
  }
  describe() {
    return "never callable";
  }
}

const replaced = new ReturnsPlainObject("original");
console.log("label:", replaced.labelText, "- instance?", replaced instanceof ReturnsPlainObject);
console.log("method exists?", typeof replaced.describe);

// ---- OUTPUT ----
// same cached instance returned? true
// still a real instance: true hello Soumya
// label: replaced - instance? false
// method exists? undefined

// ---- ANSWER ----
// Returning an object from a constructor overrides this, which is useful for
// caching but loses the class identity when the object is plain.
