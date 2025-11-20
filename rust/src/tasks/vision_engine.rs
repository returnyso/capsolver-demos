use reqwest::Client;
use serde_json::{json, Value};

const API_KEY: &str = "YOUR_API_KEY";
const API_URL: &str = "https://api.capsolver.com";

async fn create_task(task_payload: Value) -> Option<Value> {
    let client = Client::new();
    let payload = json!({
        "clientKey": API_KEY,
        "task": task_payload
    });

    match client.post(format!("{}/createTask", API_URL)).json(&payload).send().await {
        Ok(res) => res.json().await.ok(),
        Err(e) => {
            println!("Error creating task: {}", e);
            None
        }
    }
}

#[tokio::main]
async fn main() {
    println!("--- VisionEngine (Generic) Example ---");
    let base64_audio = "UklGRi...";

    let task_payload = json!({
        "type": "VisionEngine",
        "module": "common_voice",
        "body": base64_audio
    });

    if let Some(result) = create_task(task_payload).await {
        if result["errorId"].as_i64() == Some(0) {
            println!("Result: {}", result["solution"]["text"]);
        } else {
            println!("Failed: {:?}", result);
        }
    }
}
