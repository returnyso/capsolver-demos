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

async function geetestTaskExample() {
    console.log("--- GeeTestTask (Token) Example ---");
    const taskPayload = {
        "type": "GeeTestTaskProxyLess",
        "websiteURL": "https://www.geetest.com/en/demo",
        "gt": "022397c99c9f646f6477822485f30404",
        "challenge": "12345678abc90123d45678ef90123a456"
    };

    const task = await createTask(taskPayload);
    if (task && task.errorId === 0) {
        const taskId = task.taskId;
        console.log(`Task created, ID: ${taskId}`);
        const result = await getTaskResult(taskId);
        if (result) {
            console.log(`Challenge: ${result.solution.challenge}`);
            console.log(`Validate: ${result.solution.validate}`);
            console.log(`Seccode: ${result.solution.seccode}`);
        }
    } else {
        console.error("Failed to create task:", task);
    }
}

geetestTaskExample();
