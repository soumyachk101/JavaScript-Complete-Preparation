/* =============================================================
   14-Error-Handling / 08-practice-error-handling / Q15
   ============================================================= */

// ---- QUESTION ----
// You are calling a third-party-style function whose error behaviour you do
// not fully control - how do you wrap that call so its failures never
// surprise the rest of your code?

// ---- EXPLANATION ----
// Third-party code sometimes throws inconsistent things: a real Error here, a
// plain string there, occasionally something with neither a name nor a
// message. Your own code should not have to guess what it might get back.
// A wrapper function catches whatever the third-party call throws, normalises
// it into a real Error with a consistent message ("thirdPartyLib.doThing
// failed: ..."), and only THAT normalised error leaves the wrapper.
// The trap: rethrowing the raw third-party error unchanged means every future
// caller has to rediscover its quirks on their own - normalise once, here.

// ---- CODE ----
const thirdPartyLib = {
  // simulates a real dependency that sometimes throws a bare string
  parseLegacyFormat(text) {
    if (text === "bad") {
      throw "legacy parser blew up"; // not an Error - a bare string
    }
    return { parsed: text.toUpperCase() };
  },
};

function safeParseLegacyFormat(text) {
  try {
    return thirdPartyLib.parseLegacyFormat(text);
  } catch (rawError) {
    const reason = rawError instanceof Error ? rawError.message : String(rawError);
    throw new Error(`thirdPartyLib.parseLegacyFormat failed: ${reason}`);
  }
}

console.log(safeParseLegacyFormat("hello"));

try {
  safeParseLegacyFormat("bad");
} catch (error) {
  console.log("caught name   :", error.constructor.name);
  console.log("caught message:", error.message);
  console.log("is a real Error?", error instanceof Error);
}

// ---- OUTPUT ----
// { parsed: 'HELLO' }
// caught name   : Error
// caught message: thirdPartyLib.parseLegacyFormat failed: legacy parser blew up
// is a real Error? true

// ---- ANSWER ----
// Wrap the third-party call, catch whatever it throws, and rethrow one
// normalised real Error so the rest of your code never sees the raw quirks.
