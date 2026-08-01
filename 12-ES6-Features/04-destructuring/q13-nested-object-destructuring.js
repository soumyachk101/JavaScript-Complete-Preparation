/* =============================================================
   12-ES6-Features / 04-destructuring / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you pull a value out of an object that is nested several levels deep,
// using a single destructuring statement?

// ---- EXPLANATION ----
// A property pattern can itself contain another property pattern, so you mirror
// the shape of the nested object instead of chaining dots on the right-hand
// side.
// Only the innermost names you list become variables - the intermediate
// levels (user, profile) are just navigation and are never bound unless you
// ask for them too.
// This replaces a chain like data.user.profile.displayName with a pattern that
// documents the shape you expect while reading only what you need.
// The trap is the same as nested arrays: if an intermediate level is missing,
// destructuring throws before it ever reaches the inner name.

// ---- CODE ----
const apiUserPayload = {
  user: {
    id: 501,
    profile: {
      displayName: "priya_codes",
      location: "Kolkata",
    },
  },
};

// old way - chained dot access
const oldDisplayName = apiUserPayload.user.profile.displayName;
console.log("old way:", oldDisplayName);

// new way - nested object destructuring
const {
  user: {
    id: userId,
    profile: { displayName, location },
  },
} = apiUserPayload;
console.log("new way:", userId, displayName, location);

// intermediate levels are not bound to any variable
console.log("is 'user' a binding?", typeof user === "undefined" ? "no" : "yes");
console.log("is 'profile' a binding?", typeof profile === "undefined" ? "no" : "yes");

// a missing intermediate level throws, so guard with a default object
const guestPayload = { user: { id: 999 } };
const {
  user: { profile: { displayName: guestDisplayName } = {} },
} = guestPayload;
console.log("missing profile, guarded:", guestDisplayName);

// without the guard, a missing intermediate level throws a TypeError
try {
  const {
    user: {
      profile: { displayName: brokenName },
    },
  } = guestPayload;
  console.log("never reached:", brokenName);
} catch (error) {
  console.log("error name:", error.constructor.name);
}

// ---- OUTPUT ----
// old way: priya_codes
// new way: 501 priya_codes Kolkata
// is 'user' a binding? no
// is 'profile' a binding? no
// missing profile, guarded: undefined
// error name: TypeError

// ---- ANSWER ----
// Nest property patterns to mirror the object's shape and pull out only the
// deepest names you need; a missing intermediate level throws unless you give
// it a default object to fall back on.
