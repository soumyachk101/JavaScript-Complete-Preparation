/* =============================================================
   14-Error-Handling / 05-custom-errors / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you build a `PermissionError` that tells the caller both who was
// denied and what action they attempted?

// ---- EXPLANATION ----
// "permission denied" alone forces the reader to go dig through logs around it
// to figure out who tried what. Attaching `requiredRole` and `attemptedAction`
// fields makes the error self-contained.
// This also lets a UI layer show a specific message ("you need the 'admin'
// role to delete users") built straight from the error's own fields, instead
// of hardcoding that text somewhere far from where the check happens.
// The trap: a bare `new Error("permission denied")` is technically correct but
// throws away exactly the details a security audit log would want to keep.

// ---- CODE ----
class PermissionError extends Error {
  constructor(attemptedAction, requiredRole) {
    super(`permission denied: '${attemptedAction}' requires role '${requiredRole}'`);
    this.name = "PermissionError";
    this.attemptedAction = attemptedAction;
    this.requiredRole = requiredRole;
  }
}

function deleteUser(currentUserRole) {
  if (currentUserRole !== "admin") {
    throw new PermissionError("deleteUser", "admin");
  }
  return "user deleted";
}

console.log(deleteUser("admin"));

try {
  deleteUser("editor");
} catch (error) {
  console.log("name           :", error.name);
  console.log("message        :", error.message);
  console.log("attemptedAction:", error.attemptedAction);
  console.log("requiredRole   :", error.requiredRole);
  console.log("is a PermissionError?", error instanceof PermissionError);
}

// ---- OUTPUT ----
// user deleted
// name           : PermissionError
// message        : permission denied: 'deleteUser' requires role 'admin'
// attemptedAction: deleteUser
// requiredRole   : admin
// is a PermissionError? true

// ---- ANSWER ----
// PermissionError carries the attempted action and the role that was required,
// so both a UI message and an audit log can be built straight from its fields.
