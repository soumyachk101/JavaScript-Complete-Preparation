/* =============================================================
   14-Error-Handling / 08-practice-error-handling / Q16
   ============================================================= */

// ---- QUESTION ----
// The same "normalise whatever it throws" idea from Q15 - what does it look
// like when the risky third-party call is asynchronous instead of
// synchronous?

// ---- EXPLANATION ----
// An async third-party call fails by REJECTING its promise rather than
// throwing synchronously, but the same trust problem applies: the rejection
// reason might not be a proper Error.
// `await` inside a try/catch turns that rejection into a normal catch, exactly
// like a synchronous throw would - from there the same normalising logic from
// Q15 applies unchanged.
// The trap: forgetting the `await` means the try/catch never sees the
// rejection at all - it would resolve to a Promise object instead of running
// the catch block, and the real failure would surface as an unhandled
// rejection instead.

// ---- CODE ----
const thirdPartyApiClient = {
  fetchUserAsync(userId) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (userId === "missing") {
          reject({ code: 404, description: "user not found" }); // not a real Error
        } else {
          resolve({ id: userId, name: "Amy" });
        }
      }, 5);
    });
  },
};

async function safeFetchUser(userId) {
  try {
    return await thirdPartyApiClient.fetchUserAsync(userId);
  } catch (rawError) {
    const reason = rawError instanceof Error ? rawError.message : JSON.stringify(rawError);
    throw new Error(`thirdPartyApiClient.fetchUserAsync failed: ${reason}`);
  }
}

async function main() {
  const user = await safeFetchUser("42");
  console.log("fetched:", user);

  try {
    await safeFetchUser("missing");
  } catch (error) {
    console.log("caught message:", error.message);
    console.log("is a real Error?", error instanceof Error);
  }
}

main().catch((error) => console.log("unexpected top-level failure:", error.message));

// ---- OUTPUT ----
// fetched: { id: '42', name: 'Amy' }
// caught message: thirdPartyApiClient.fetchUserAsync failed: {"code":404,"description":"user not found"}
// is a real Error? true

// ---- ANSWER ----
// await the risky call inside try/catch so a rejection behaves like a throw,
// then normalise whatever was rejected into one real Error, same as Q15.
