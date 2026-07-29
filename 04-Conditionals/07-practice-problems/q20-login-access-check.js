/* =============================================================
   04-Conditionals / 07-practice-problems / Q20
   ============================================================= */

// ---- QUESTION ----
// Write a login check that verifies the username and password, refuses locked
// accounts, and then decides which dashboard the user should see by role.

// ---- EXPLANATION ----
// There are several conditions, so write it in guard clause style: reject bad
// cases early.
// The locked account check must come BEFORE the password check, otherwise a
// locked user would get a confusing "wrong password" message.
// Only after every check passes does the role decide the dashboard.
// Using guard clauses reduces nesting and keeps the code flat.

// ---- CODE ----
const registeredUsers = {
  soumya: { password: "js2024", isLocked: false, role: "admin" },
  rahul: { password: "pass123", isLocked: false, role: "member" },
  priya: { password: "secret9", isLocked: true, role: "member" },
};

function attemptLogin(userName, passwordEntered) {
  const account = registeredUsers[userName];

  if (!account) {
    return "no such user";
  }
  if (account.isLocked) {
    return "account is locked, contact support";
  }
  if (account.password !== passwordEntered) {
    return "wrong password";
  }
  return account.role === "admin" ? "welcome, opening admin dashboard" : "welcome, opening member dashboard";
}

const attempts = [
  ["soumya", "js2024"],
  ["rahul", "pass123"],
  ["rahul", "wrongone"],
  ["priya", "secret9"],
  ["unknown", "anything"],
];

for (const attempt of attempts) {
  console.log("user =", attempt[0], "| password =", attempt[1], "->", attemptLogin(attempt[0], attempt[1]));
}

// ---- OUTPUT ----
// user = soumya | password = js2024 -> welcome, opening admin dashboard
// user = rahul | password = pass123 -> welcome, opening member dashboard
// user = rahul | password = wrongone -> wrong password
// user = priya | password = secret9 -> account is locked, contact support
// user = unknown | password = anything -> no such user

// ---- ANSWER ----
// Use guard clauses to reject bad cases early, then decide the dashboard by role.
// The locked check must come before the password check.
