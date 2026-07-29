/* =============================================================
   13-Async-Promises / 05-async-await / Q07
   ============================================================= */

// ---- QUESTION ----
// Where can the `async` keyword be placed besides a normal function
// declaration?

// ---- EXPLANATION ----
// `async` can go in front of a function declaration, a function expression, an
// arrow function, an object method shorthand and a class method. In every case
// the rule is identical: the function returns a promise and may use `await`
// inside. The trap is putting `await` in a nested plain callback inside an async
// function - the callback is a different function and is not async.

// ---- CODE ----
function delay(milliseconds, value) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(value);
    }, milliseconds);
  });
}

const asyncArrowLoader = async () => {
  return await delay(10, "from async arrow");
};

const reportService = {
  async buildReport() {
    return await delay(10, "from async object method");
  },
};

class TemperatureSensor {
  async read() {
    return await delay(10, "from async class method");
  }
}

async function runAllForms() {
  console.log(await asyncArrowLoader());
  console.log(await reportService.buildReport());
  console.log(await new TemperatureSensor().read());
}

runAllForms();

// ---- OUTPUT ----
// from async arrow
// from async object method
// from async class method

// ---- ANSWER ----
// `async` works on declarations, expressions, arrows, object methods and class
// methods, and always means "returns a promise, may use await".
