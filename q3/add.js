//question3 - add.js
// we create 'Logs' dir if missing, changes CWD to it, than creates 10 log files with some text, and prints file names.\

const fs = require("fs");
const path = require("path");

(function main() {
    const logsDir = path.join(process.cwd(), "Logs");

    // Create Logs directory if it does not exist
    if (!fs.existsSync(logsDir)) {
        fs.mkdirSync(logsDir);
        console.log("It created directory:", logsDir);
    } else {
        console.log("Directory already existss:", logsDir);
    }

    // Change current working directory to Logs
    process.chdir(logsDir);
    console.log("Current working directory:", process.cwd());

    // Create 10 log files
    for (let i = 0; i < 10; i++) {
        const fileName = `log${i}.txt`;
        fs.writeFileSync(fileName, `This is log file #${i}\n`, "utf8");
        console.log("Created file:", fileName);
    }
})();
