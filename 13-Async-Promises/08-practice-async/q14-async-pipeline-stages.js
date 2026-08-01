/* =============================================================
   13-Async-Promises / 08-practice-async / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you run several async steps as a pipeline, where each stage takes the
// previous stage's output as its own input?

// ---- EXPLANATION ----
// A small runner loops over an array of stage functions, awaiting each one and
// feeding its result into the next iteration as the new input. This keeps the
// stages themselves simple and swappable, since each one only needs to know
// how to transform one value into the next. Because each stage awaits the one
// before it, they run strictly in order, never in parallel.

// ---- CODE ----
function delay(milliseconds, valueToResolve) {
  return new Promise((resolve) => setTimeout(() => resolve(valueToResolve), milliseconds));
}

function normalizeStage(input) {
  return delay(15, input.trim().toLowerCase());
}

function validateStage(input) {
  return delay(15, input + "|validated");
}

function enrichStage(input) {
  return delay(15, input + "|enriched");
}

async function runPipeline(input, stages) {
  let currentValue = input;
  for (const stage of stages) {
    currentValue = await stage(currentValue);
    console.log("after " + stage.name + ":", currentValue);
  }
  return currentValue;
}

async function main() {
  const rawInput = "  Raw-Data  ";
  const finalResult = await runPipeline(rawInput, [normalizeStage, validateStage, enrichStage]);
  console.log("pipeline result:", finalResult);
}

main();

// ---- OUTPUT ----
// after normalizeStage: raw-data
// after validateStage: raw-data|validated
// after enrichStage: raw-data|validated|enriched
// pipeline result: raw-data|validated|enriched

// ---- ANSWER ----
// A for-of loop that awaits each stage and passes its result into the next
// one builds a strictly ordered async pipeline.
