/* =============================================================
   15-Classes-OOP / 02-constructor-and-fields / Q07
   ============================================================= */

// ---- QUESTION ----
// How do a field default and a constructor argument work together?

// ---- EXPLANATION ----
// The field default gives the property a safe starting value, and the constructor
// replaces it only when a caller supplies something.
// This pattern keeps the class usable with zero arguments while still being
// configurable.
// The trap is assigning unconditionally -> passing nothing then wipes the default
// with undefined.

// ---- CODE ----
class ServerConfig {
  hostName = "localhost";
  portNumber = 3000;

  constructor(hostName, portNumber) {
    if (hostName !== undefined) {
      this.hostName = hostName;
    }
    if (portNumber !== undefined) {
      this.portNumber = portNumber;
    }
  }
}

const defaultConfig = new ServerConfig();
const customConfig = new ServerConfig("api.example.com", 8080);
const partialConfig = new ServerConfig(undefined, 9090);

console.log("default config:", defaultConfig.hostName, defaultConfig.portNumber);
console.log("custom config:", customConfig.hostName, customConfig.portNumber);
console.log("partial config:", partialConfig.hostName, partialConfig.portNumber);

// ---- OUTPUT ----
// default config: localhost 3000
// custom config: api.example.com 8080
// partial config: localhost 9090

// ---- ANSWER ----
// Field defaults survive unless the constructor is actually given a value, which
// keeps a no-argument call safe.
