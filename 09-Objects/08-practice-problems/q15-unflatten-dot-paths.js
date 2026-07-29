/* =============================================================
   09-Objects / 08-practice-problems / Q15
   ============================================================= */

// ---- QUESTION ----
// Write the reverse function that rebuilds a nested object from dot-path keys.

// ---- EXPLANATION ----
// Split each key on the dot, then walk the path creating a missing level as an
// empty object, and assign the value at the last segment.
// The trap is assigning to the pointer variable itself instead of a property
// of it — that just rebinds the local variable and the result stays empty.
// Keep a cursor that moves one level deeper on every segment.

// ---- CODE ----
function unflattenObject(flatObject) {
  const nestedResult = {};
  for (const [dottedKey, currentValue] of Object.entries(flatObject)) {
    const pathSegments = dottedKey.split(".");
    let cursor = nestedResult;
    for (let segmentIndex = 0; segmentIndex < pathSegments.length - 1; segmentIndex++) {
      const segmentName = pathSegments[segmentIndex];
      cursor[segmentName] ??= {};
      cursor = cursor[segmentName];
    }
    cursor[pathSegments[pathSegments.length - 1]] = currentValue;
  }
  return nestedResult;
}

const flatSettings = {
  "theme.mode": "dark",
  "theme.accent": "blue",
  "editor.font.size": 14,
  "language": "en",
};

const rebuilt = unflattenObject(flatSettings);
console.log("rebuilt =", JSON.stringify(rebuilt));
console.log("theme.mode =", rebuilt.theme.mode);
console.log("editor.font.size =", rebuilt.editor.font.size);
console.log("top level keys =", Object.keys(rebuilt));

// ---- OUTPUT ----
// rebuilt = {"theme":{"mode":"dark","accent":"blue"},"editor":{"font":{"size":14}},"language":"en"}
// theme.mode = dark
// editor.font.size = 14
// top level keys = [ 'theme', 'editor', 'language' ]

// ---- ANSWER ----
// Split on dots, create each missing level with ??= {}, move a cursor down, and assign at the last segment.
