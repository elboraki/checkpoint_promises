# Checkpoint: Promises & Async/Await

Solutions for all 5 tasks on iterating, awaiting, error-handling, chaining and parallelising async work.

## Tasks Covered

1. **`iterateWithAsyncAwait(values)`** — logs each value with a 1s delay.
2. **`awaitCall()`** — awaits a simulated API response and logs the data.
3. **Error handling + `chainedAsyncFunctions()`** — `awaitCall` catches failures gracefully; three async steps are chained sequentially.
4. **`concurrentRequests()`** — two API calls run concurrently with `Promise.all`.
5. **`parallelCalls(urls)`** — fetches every URL in parallel using `Promise.all`.

## Run

Requires Node.js 18+ (for the global `fetch`).

```bash
node index.js
```

## Notes

- `delay(ms)` is a small helper that wraps `setTimeout` in a Promise.
- Each task is followed by a short demo at the bottom of `index.js`.
- To simulate a failure in Task 03, change `fakeApiCall(false)` to `fakeApiCall(true)` inside `awaitCall`.
