// question3 -- remove.js
// remove all files inside 'Logs' directory, prints each file name as it's deleted, then removes the directory
const fs = require("fs");
const path = require("path");
(function main() {
    const logsDir = path.join(process.cwd(), "Logs");

    if (!fs.existsSync(logsDir)) {
        console.log("No 'Logs' directory to remove");
        return;
    }

    //list files before deleting
    const files = fs.readdirSync(logsDir);
    if (files.length === 0) {
        console.log("'Logs' directory is empty");
    } else {
        console.log("Deleting files in 'Logs':");
        for (const f of files) {
            const fullPath = path.join(logsDir, f);
            fs.unlinkSync(fullPath);
            console.log("Deleted file:", f);
        }
    }

    //remove the Logs directoy

    fs.rmdirSync(logsDir);
    console.log("Removed directory:logs");
})();
