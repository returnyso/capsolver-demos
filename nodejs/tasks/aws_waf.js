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

async function awsWafClassificationExample() {
    console.log("--- AwsWafClassification Example ---");
    const base64Images = [
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="
    ];

    const taskPayload = {
        "type": "AwsWafClassification",
        "images": base64Images,
        "question": "aws:toy_car:car"
    };

    const result = await createTask(taskPayload);
    if (result && result.errorId === 0) {
        console.log(`Result: ${JSON.stringify(result.solution.objects)}`);
    } else {
        console.error("Failed:", result);
    }
}

async function awsWafTaskExample() {
    console.log("--- AntiAwsWafTask (Token) Example ---");
    const taskPayload = {
        "type": "AntiAwsWafTaskProxyLess",
        "websiteURL": "https://example.com",
        "awsKey": "AQIDAHjc...",
        "awsIv": "...",
        "awsContext": "..."
    };

    const task = await createTask(taskPayload);
    if (task && task.errorId === 0) {
        const taskId = task.taskId;
        console.log(`Task created, ID: ${taskId}`);
        const result = await getTaskResult(taskId);
        if (result) {
            console.log(`Cookie: ${result.solution.cookie}`);
        }
    } else {
        console.error("Failed to create task:", task);
    }
}

awsWafClassificationExample();
awsWafTaskExample();
