/* =============================================================
   04-Conditionals / 07-practice-problems / Q22
   ============================================================= */

// ---- QUESTION ----
// Validate a signup form and return a LIST of every error found, instead of
// stopping at the first problem.

// ---- BEKKHA (Bangla) ----
// Prothom error-ei return kore dile user ekta ekta kore error dekhe biroktho hoy.
// Tar cheye sob if alada rakho ar error message ekta array-te push koro.
// Sesh-e array khali hole form valid, na hole sob error ekshathe dekhao.
// Ekhane return noy, sudhu if use kora hocche -- setai key idea.

// ---- CODE ----
function validateSignupForm(formData) {
  const errorMessages = [];

  if (!formData.userName || formData.userName.trim() === "") {
    errorMessages.push("username is required");
  } else if (formData.userName.length < 3) {
    errorMessages.push("username must be at least 3 characters");
  }

  if (!formData.emailAddress || !formData.emailAddress.includes("@")) {
    errorMessages.push("email must contain @");
  }

  if (!formData.passwordText || formData.passwordText.length < 8) {
    errorMessages.push("password must be at least 8 characters");
  }

  if (formData.passwordText !== formData.confirmPassword) {
    errorMessages.push("passwords do not match");
  }

  if (formData.userAge === undefined || formData.userAge < 13) {
    errorMessages.push("you must be at least 13 years old");
  }

  return errorMessages;
}

const formsToTest = [
  { userName: "soumya", emailAddress: "soumya@mail.com", passwordText: "js123456", confirmPassword: "js123456", userAge: 22 },
  { userName: "ab", emailAddress: "bademail.com", passwordText: "short", confirmPassword: "different", userAge: 10 },
  { userName: "", emailAddress: "", passwordText: "", confirmPassword: "", userAge: undefined },
];

for (const formData of formsToTest) {
  const errorMessages = validateSignupForm(formData);
  console.log("form userName =", JSON.stringify(formData.userName));
  if (errorMessages.length === 0) {
    console.log("  valid form, no errors");
  } else {
    console.log("  errors found:", errorMessages.length);
    for (const errorMessage of errorMessages) {
      console.log("   -", errorMessage);
    }
  }
}

// ---- OUTPUT ----
// form userName = "soumya"
//   valid form, no errors
// form userName = "ab"
//   errors found: 5
//    - username must be at least 3 characters
//    - email must contain @
//    - password must be at least 8 characters
//    - passwords do not match
//    - you must be at least 13 years old
// form userName = ""
//   errors found: 4
//    - username is required
//    - email must contain @
//    - password must be at least 8 characters
//    - you must be at least 13 years old

// ---- UTTOR (short answer) ----
// Prothom error-e return na kore sob if cholte dao ar error array-te push koro.
// Sesh-e array khali hole form valid.
