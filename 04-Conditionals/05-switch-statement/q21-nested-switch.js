/* =============================================================
   04-Conditionals / 05-switch-statement / Q21
   ============================================================= */

// ---- QUESTION ----
// How do nested switch statements work, and which switch does an inner `break`
// belong to?

// ---- EXPLANATION ----
// A switch can be written inside another switch's case -> a nested switch.
// An inner break only ends the inner switch, not the outer one.
// So the outer case also needs its own break, otherwise it falls through.
// Nesting beyond two levels hurts readability -> split it into functions.

// ---- CODE ----
function routeRequest(httpMethod, resourceName) {
  switch (httpMethod) {
    case "GET":
      switch (resourceName) {
        case "users":
          console.log(httpMethod, resourceName, "-> returned the user list");
          break;
        case "orders":
          console.log(httpMethod, resourceName, "-> returned the order list");
          break;
        default:
          console.log(httpMethod, resourceName, "-> unknown resource");
      }
      break;
    case "POST":
      console.log(httpMethod, resourceName, "-> created a new record");
      break;
    default:
      console.log(httpMethod, "-> method not supported");
  }
}

routeRequest("GET", "users");
routeRequest("GET", "invoices");
routeRequest("POST", "orders");
routeRequest("DELETE", "users");

// ---- OUTPUT ----
// GET users -> returned the user list
// GET invoices -> unknown resource
// POST orders -> created a new record
// DELETE -> method not supported

// ---- ANSWER ----
// An inner break only closes the inner switch, the outer switch keeps going.
// So the outer case needs its own separate break too.
