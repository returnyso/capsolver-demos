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

async function visionEngineExample() {
    console.log("--- VisionEngine (Generic) Example ---");
    const base64Audio = "UklGRi...";

    const taskPayload = {
        "type": "VisionEngine",
        "module": "common_voice",
        "body": base64Audio
    };

    const result = await createTask(taskPayload);
    if (result && result.errorId === 0) {
        console.log(`Result: ${result.solution.text}`);
    } else {
        console.error("Failed:", result);
    }
}

visionEngineExample();
