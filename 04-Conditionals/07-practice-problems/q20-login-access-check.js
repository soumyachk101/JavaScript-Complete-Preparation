/* =============================================================
   04-Conditionals / 07-practice-problems / Q20
   ============================================================= */

// ---- QUESTION ----
// Write a login check that verifies the username and password, refuses locked
// accounts, and then decides which dashboard the user should see by role.

// ---- BEKKHA (Bangla) ----
// Onek shorto ache, tai guard clause style-e likho: kharap case age reject koro.
// Locked account check password check-er AGE hote hobe, na hole locked user-o
// "wrong password" message pabe, ja confusing.
// Sob check pass korar por-i role dekhe dashboard thik hoy.
// Guard clause use korle nesting kome jay ar code flat thake.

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

// ---- UTTOR (short answer) ----
// Guard clause diye kharap case age reject koro, tarpor role dekhe dashboard dao.
// Locked check password check-er age rakhte hobe.
