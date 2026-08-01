/* =============================================================
   14-Error-Handling / 08-practice-error-handling / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you write one small "error boundary" helper that runs a function,
// catches anything it throws, reports it, and returns a safe fallback instead
// of crashing the caller?

// ---- EXPLANATION ----
// This is the same idea as a UI framework's error boundary, shrunk down to
// plain functions: `runWithBoundary(fn, fallbackValue, onError)` calls `fn`,
// and if it throws, calls `onError` with the error for reporting and then
// returns `fallbackValue` instead of letting the exception escape.
// This is useful at the edges of your program - a request handler, a
// scheduled job, a widget on a dashboard - where one failing piece should not
// take down everything else running alongside it.
// The trap: an error boundary that swallows the error WITHOUT calling
// `onError` is just silent failure again - reporting is the whole point.

// ---- CODE ----
function runWithBoundary(fn, fallbackValue, onError) {
  try {
    return fn();
  } catch (error) {
    onError(error);
    return fallbackValue;
  }
}

function renderWidget(widgetName) {
  if (widgetName === "broken-widget") {
    throw new Error(`${widgetName} failed to render`);
  }
  return `<widget name="${widgetName}" />`;
}

const dashboardWidgets = ["chart", "broken-widget", "table"];

const renderedWidgets = dashboardWidgets.map((widgetName) =>
  runWithBoundary(
    () => renderWidget(widgetName),
    `<widget name="${widgetName}" status="failed" />`,
    (error) => console.log(`error boundary caught: ${error.message}`)
  )
);

console.log("rendered widgets:");
for (const widgetMarkup of renderedWidgets) {
  console.log(" ", widgetMarkup);
}
console.log("the dashboard finished rendering despite one broken widget");

// ---- OUTPUT ----
// error boundary caught: broken-widget failed to render
// rendered widgets:
//   <widget name="chart" />
//   <widget name="broken-widget" status="failed" />
//   <widget name="table" />
// the dashboard finished rendering despite one broken widget

// ---- ANSWER ----
// runWithBoundary catches, reports via onError, and returns a fallback value
// so one failing piece cannot crash the caller running alongside it.
