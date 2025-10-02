// callbacks.js
// Createe 2 promises similar to the brief:
// -resolvedPromise: resolves after 500ms
// -rejectedPromise: rejects after 500ms
// after it call both

const resolvedPromise = () =>
    new Promise((resolve) => {
        setTimeout(() => {
            resolve("resolvedPromise: Successfully done!(after 500ms)");
        }, 500);
    });

const rejectedPromise = () =>
    new Promise((_, reject) => {
        setTimeout(() => {
            reject(new Error("rejectedPromise: Ooops..Something went wrong(after 500ms)"));
        }, 500);
    });

// then|catch
resolvedPromise()
    .then((msg) => console.log("Question2 ->", msg))
    .catch((err) => console.error("Question2 ->", err.message));

rejectedPromise()
    .then((msg) => console.log("Question2 ->", msg))
    .catch((err) => console.error("Question2 ->", err.message));

// async|await

async function runBoth() {
    try {
        const ok = await resolvedPromise();
        console.log("Question2(async) ->", ok);
    } catch (e) {
        console.error("Question2(async) ->", e.message);
    }

    try {
        const no = await rejectedPromise();
        console.log("Question2(async) ->", no);
    } catch (e) {
        console.error("Question2(async) ->", e.message);
    }
}
runBoth();
