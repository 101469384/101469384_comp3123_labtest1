// q1.js
// ES6 function that returns a Promise, filters non-strings,and lowercases the remaining words

const lowerCaseWords = (mixedArr) => {
    return new Promise((resolve, reject) => {
        // Validate input
        if (!Array.isArray(mixedArr)) {
            return reject(new Error("Input must be an array."));
        }

        // Keep only strings, then lowercase them
        const result = mixedArr
            .filter((item) => typeof item === "string")
            .map((str) => str.toLowerCase());

        resolve(result);
    });
};

const sample = ["HELLO", 25, null, "People", true, "My Name", { a: 1 }, "SOFIIA"];

lowerCaseWords(sample)
    .then((res) => {
        console.log("Question1 -> The Result is:", res);
        // Expected: ['hello', 'world', 'javascript', 'es6']
    })
    .catch((err) => console.error("Q1 -> Error:", err.message));
