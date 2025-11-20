import readline from 'readline';
import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const examples = {
    "1": "tasks/image_to_text.js",
    "2": "tasks/recaptcha_v2.js",
    "3": "tasks/recaptcha_v3.js",
    "4": "tasks/turnstile.js",
    "5": "tasks/geetest.js",
    "6": "tasks/datadome.js",
    "7": "tasks/aws_waf.js",
    "8": "tasks/mtcaptcha.js",
    "9": "tasks/cloudflare_challenge.js",
    "10": "tasks/cloudflare_turnstile.js",
    "11": "tasks/vision_engine.js"
};

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function runExample(scriptPath) {
    console.log(`\nRunning ${scriptPath}...`);
    const child = spawn('node', [path.join(__dirname, scriptPath)], { stdio: 'inherit' });

    child.on('close', (code) => {
        console.log(`\nChild process exited with code ${code}`);
        mainMenu();
    });
}

function mainMenu() {
    console.log("\n--- Capsolver Node.js Demo ---");
    console.log("1. ImageToText");
    console.log("2. ReCaptcha V2 (Token & Classification)");
    console.log("3. ReCaptcha V3 Token");
    console.log("4. Turnstile Token");
    console.log("5. GeeTest Token");
    console.log("6. DataDome Token");
    console.log("7. AWS WAF (Token & Classification)");
    console.log("8. MTCaptcha Token");
    console.log("9. Cloudflare Challenge");
    console.log("10. Cloudflare Turnstile");
    console.log("11. VisionEngine (Voice)");
    console.log("q. Quit");

    rl.question('Select an example to run: ', (choice) => {
        if (choice.toLowerCase() === 'q') {
            rl.close();
            process.exit(0);
        }

        if (examples[choice]) {
            runExample(examples[choice]);
        } else {
            console.log("Invalid selection.");
            mainMenu();
        }
    });
}

mainMenu();
