use reqwest::Client;
use serde_json::{json, Value};
use std::{thread, time::Duration};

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

async fn get_task_result(task_id: &str) -> Option<Value> {
    let client = Client::new();
    let payload = json!({
        "clientKey": API_KEY,
        "taskId": task_id
    });

    let start_time = std::time::Instant::now();
    loop {
        match client.post(format!("{}/getTaskResult", API_URL)).json(&payload).send().await {
            Ok(res) => {
                if let Ok(result) = res.json::<Value>().await {
                    if let Some(status) = result["status"].as_str() {
                        if status == "ready" {
                            return Some(result);
                        } else if status == "failed" {
                            println!("Task failed: {}", result["errorDescription"]);
                            return Some(result);
                        }
                    }
                }
            }
            Err(e) => println!("Error getting task result: {}", e),
        }

        println!("Task processing, waiting...");
        thread::sleep(Duration::from_secs(2));

        if start_time.elapsed().as_secs() > 120 {
            println!("Timeout waiting for task result");
            return None;
        }
    }
}

#[tokio::main]
async fn main() {
    println!("--- ReCaptchaV3Task (Token) Example ---");
    let task_payload = json!({
        "type": "ReCaptchaV3TaskProxyLess",
        "websiteURL": "https://recaptcha-demo.appspot.com/recaptcha-v3-request-scores.php",
        "websiteKey": "6LdyC2cUAAAAACGuDKpXeDorzUDSXzhJoDDkWyWw",
        "pageAction": "examples/v3scores",
        "minScore": 0.7
    });

    if let Some(task) = create_task(task_payload).await {
        if task["errorId"].as_i64() == Some(0) {
            if let Some(task_id) = task["taskId"].as_str() {
                println!("Task created, ID: {}", task_id);
                if let Some(result) = get_task_result(task_id).await {
                    if let Some(token) = result["solution"]["gRecaptchaResponse"].as_str() {
                        println!("Token: {}", token);
                    }
                }
            }
        } else {
            println!("Failed to create task: {:?}", task);
        }
    }
}
