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

async function imageToTextExample() {
    console.log("--- ImageToTextTask Example ---");
    const base64Image = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";

    const taskPayload = {
        "type": "ImageToTextTask",
        "body": base64Image
    };

    const result = await createTask(taskPayload);
    if (result && result.errorId === 0) {
        console.log(`Result: ${result.solution.text}`);
    } else {
        console.error("Failed:", result);
    }
}

imageToTextExample();
