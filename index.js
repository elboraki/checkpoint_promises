// ============================================================
// Checkpoint: Promises & Async/Await
// ============================================================

// Helper: returns a promise that resolves after `ms` milliseconds
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// ------------------------------------------------------------
// Task 01: Iterating with Async/Await
// ------------------------------------------------------------
// Logs each value of an array with a 1-second delay between logs.
async function iterateWithAsyncAwait(values) {
  for (const value of values) {
    await delay(1000);
    console.log(value);
  }
}

// ------------------------------------------------------------
// Task 02: Awaiting a Call
// ------------------------------------------------------------
// Simulates fetching data from an API and logs the response.
function fakeApiCall(shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Network error: unable to reach the API."));
      } else {
        resolve({ id: 1, name: "John Doe", role: "Developer" });
      }
    }, 1500);
  });
}

async function awaitCall() {
  try {
    const data = await fakeApiCall(false);
    console.log("Fetched data:", data);
  } catch (error) {
    // Task 03: graceful error handling
    console.error("Oops! Something went wrong while fetching data:", error.message);
  }
}

// ------------------------------------------------------------
// Task 03 (part 2): Chaining Async/Await
// ------------------------------------------------------------
async function firstStep() {
  await delay(1000);
  console.log("Step 1 completed.");
}

async function secondStep() {
  await delay(1000);
  console.log("Step 2 completed.");
}

async function thirdStep() {
  await delay(1000);
  console.log("Step 3 completed.");
}

async function chainedAsyncFunctions() {
  await firstStep();
  await secondStep();
  await thirdStep();
  console.log("All steps finished sequentially.");
}

// ------------------------------------------------------------
// Task 04: Awaiting Concurrent Requests
// ------------------------------------------------------------
function fakeApiOne() {
  return new Promise((resolve) =>
    setTimeout(() => resolve({ source: "API-1", data: [1, 2, 3] }), 1500)
  );
}

function fakeApiTwo() {
  return new Promise((resolve) =>
    setTimeout(() => resolve({ source: "API-2", data: ["a", "b", "c"] }), 1000)
  );
}

async function concurrentRequests() {
  try {
    const [resultOne, resultTwo] = await Promise.all([fakeApiOne(), fakeApiTwo()]);
    console.log("Combined results:", { resultOne, resultTwo });
  } catch (error) {
    console.error("One of the concurrent requests failed:", error.message);
  }
}

// ------------------------------------------------------------
// Task 05: Awaiting Parallel Calls
// ------------------------------------------------------------
// Fetches data from each URL in parallel and logs all responses.
async function parallelCalls(urls) {
  try {
    const requests = urls.map((url) =>
      fetch(url).then((response) => {
        if (!response.ok) {
          throw new Error(`Request to ${url} failed with status ${response.status}`);
        }
        return response.json();
      })
    );

    const responses = await Promise.all(requests);
    console.log("All responses:", responses);
    return responses;
  } catch (error) {
    console.error("Error during parallel calls:", error.message);
  }
}

// ------------------------------------------------------------
// Demo runner: executes all tasks in order
// ------------------------------------------------------------
(async function runDemo() {
  console.log("---- Task 01: iterateWithAsyncAwait ----");
  await iterateWithAsyncAwait(["Apple", "Banana", "Cherry"]);

  console.log("\n---- Task 02 & 03a: awaitCall (with error handling) ----");
  await awaitCall();

  console.log("\n---- Task 03b: chainedAsyncFunctions ----");
  await chainedAsyncFunctions();

  console.log("\n---- Task 04: concurrentRequests ----");
  await concurrentRequests();

  console.log("\n---- Task 05: parallelCalls ----");
  await parallelCalls([
    "https://jsonplaceholder.typicode.com/posts/1",
    "https://jsonplaceholder.typicode.com/posts/2",
    "https://jsonplaceholder.typicode.com/posts/3",
  ]);
})();
