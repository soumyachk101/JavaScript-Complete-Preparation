// Helper ES module: modules are always in strict mode, no "use strict" needed.

export function reportThisAtModuleScope(moduleScopeThis) {
  return String(moduleScopeThis);
}

export const thisAtModuleTopLevel = String(this);

export function assignToUndeclaredVariable() {
  // In strict mode this throws instead of creating a global.
  undeclaredTotal = 100;
  return undeclaredTotal;
}
