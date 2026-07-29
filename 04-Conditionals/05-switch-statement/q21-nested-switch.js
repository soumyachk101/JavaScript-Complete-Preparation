/* =============================================================
   04-Conditionals / 05-switch-statement / Q21
   ============================================================= */

// ---- QUESTION ----
// How do nested switch statements work, and which switch does an inner `break`
// belong to?

// ---- BEKKHA (Bangla) ----
// Ekta switch-er case-er bhitore arekta switch lekha jay -> nested switch.
// Bhitorer break sudhu bhitorer switch-take sesh kore, baiche-r ta noy.
// Tai baiche-r case-erO nijer break dorkar, na hole fallthrough hobe.
// Duito level-er beshi nesting hole readability nosto hoy -> function-e bhag koro.

// ---- CODE ----
function routeRequest(httpMethod, resourceName) {
  switch (httpMethod) {
    case "GET":
      switch (resourceName) {
        case "users":
          console.log(httpMethod, resourceName, "-> user list dilam");
          break;
        case "orders":
          console.log(httpMethod, resourceName, "-> order list dilam");
          break;
        default:
          console.log(httpMethod, resourceName, "-> unknown resource");
      }
      break;
    case "POST":
      console.log(httpMethod, resourceName, "-> notun record banalam");
      break;
    default:
      console.log(httpMethod, "-> method support kori na");
  }
}

routeRequest("GET", "users");
routeRequest("GET", "invoices");
routeRequest("POST", "orders");
routeRequest("DELETE", "users");

// ---- OUTPUT ----
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// Bhitorer break sudhu bhitorer switch bondho kore, baiche-r switch cholte thake.
// Tai baiche-r case-eO alada break dite hobe.
