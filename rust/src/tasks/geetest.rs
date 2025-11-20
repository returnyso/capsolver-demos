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
    println!("--- GeeTestTask (Token) Example ---");
    let task_payload = json!({
        "type": "GeeTestTaskProxyLess",
        "websiteURL": "https://www.geetest.com/en/demo",
        "gt": "022397c99c9f646f6477822485f30404",
        "challenge": "12345678abc90123d45678ef90123a456"
    });

    if let Some(task) = create_task(task_payload).await {
        if task["errorId"].as_i64() == Some(0) {
            if let Some(task_id) = task["taskId"].as_str() {
                println!("Task created, ID: {}", task_id);
                if let Some(result) = get_task_result(task_id).await {
                    println!("Challenge: {}", result["solution"]["challenge"]);
                    println!("Validate: {}", result["solution"]["validate"]);
                    println!("Seccode: {}", result["solution"]["seccode"]);
                }
            }
        } else {
            println!("Failed to create task: {:?}", task);
        }
    }
}
