import axios from 'axios';

const API_KEY = "YOUR_API_KEY";
const API_URL = "https://api.capsolver.com";

async function createTask(taskPayload) {
    try {
        const response = await axios.post(`${API_URL}/createTask`, {
            clientKey: API_KEY,
            task: taskPayload
        });
        return response.data;
    } catch (error) {
        console.error("Error creating task:", error.message);
        return null;
    }
}

async function getTaskResult(taskId) {
    const start_time = Date.now();
    while (true) {
        try {
            const response = await axios.post(`${API_URL}/getTaskResult`, {
                clientKey: API_KEY,
                taskId: taskId
            });
            const result = response.data;

            if (result.status === "ready") {
                return result;
            } else if (result.status === "failed") {
                console.error("Task failed:", result.errorDescription);
                return result;
            }

            console.log("Task processing, waiting...");
            await new Promise(resolve => setTimeout(resolve, 2000));

            if (Date.now() - start_time > 120000) { // 2 minutes timeout
                console.error("Timeout waiting for task result");
                return null;
            }
        } catch (error) {
            console.error("Error getting task result:", error.message);
            return null;
        }
    }
}

async function recaptchaV2TaskExample() {
    console.log("--- ReCaptchaV2Task (Token) Example ---");
    const taskPayload = {
        "type": "ReCaptchaV2TaskProxyLess",
        "websiteURL": "https://www.google.com/recaptcha/api2/demo",
        "websiteKey": "6Le-wvkSAAAAAPBMRTvw0Q4Muexq9bi0DJwx_mJ-"
    };

    const task = await createTask(taskPayload);
    if (task && task.errorId === 0) {
        const taskId = task.taskId;
        console.log(`Task created, ID: ${taskId}`);
        const result = await getTaskResult(taskId);
        if (result) {
            console.log(`Token: ${result.solution.gRecaptchaResponse}`);
        }
    } else {
        console.error("Failed to create task:", task);
    }
}

async function recaptchaV2ClassificationExample() {
    console.log("--- ReCaptchaV2Classification Example ---");
    const base64Image = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";

    const taskPayload = {
        "type": "ReCaptchaV2Classification",
        "image": base64Image,
        "question": "44" // Example question ID
    };

    const result = await createTask(taskPayload);
    if (result && result.errorId === 0) {
        console.log(`Result: ${JSON.stringify(result.solution.objects)}`);
    } else {
        console.error("Failed:", result);
    }
}

recaptchaV2TaskExample();
recaptchaV2ClassificationExample();
