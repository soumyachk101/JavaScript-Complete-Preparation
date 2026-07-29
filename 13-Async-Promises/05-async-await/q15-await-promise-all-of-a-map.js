/* =============================================================
   13-Async-Promises / 05-async-await / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you turn an array into async results without losing the order?

// ---- EXPLANATION ----
// map with an async callback gives you an array of promises, not values, because
// every async call returns a promise. Awaiting Promise.all on that array gives an
// array of resolved values in the original positions, even though the work
// overlapped. The trap is logging the mapped array directly and seeing a list of
// pending promises.

// ---- CODE ----
function delay(milliseconds, value) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(value);
    }, milliseconds);
  });
}

async function loadCityTemperature(cityName, milliseconds) {
  return delay(milliseconds, cityName + ": 20C");
}

async function loadAllCities() {
  const cityNames = ["Dhaka", "Oslo", "Lima"];
  // The slowest city is first, to prove order is preserved.
  const durations = [90, 30, 60];

  const temperaturePromises = cityNames.map(function (cityName, cityIndex) {
    return loadCityTemperature(cityName, durations[cityIndex]);
  });

  console.log("map gave promises  :", temperaturePromises.every(function (entry) {
    return entry instanceof Promise;
  }));

  const temperatureResults = await Promise.all(temperaturePromises);
  console.log("results in order   :", temperatureResults.join(" | "));
  console.log("first is still Dhaka:", temperatureResults[0].startsWith("Dhaka"));
}

loadAllCities();

// ---- OUTPUT ----
// map gave promises  : true
// results in order   : Dhaka: 20C | Oslo: 20C | Lima: 20C
// first is still Dhaka: true

// ---- ANSWER ----
// map produces promises; `await Promise.all(...)` turns them into values while
// keeping the original array order.
