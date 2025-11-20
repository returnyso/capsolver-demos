import requests
import time

API_KEY = "YOUR_API_KEY"
API_URL = "https://api.capsolver.com"

def create_task(task_payload):
    url = f"{API_URL}/createTask"
    payload = {
        "clientKey": API_KEY,
        "task": task_payload
    }
    try:
        response = requests.post(url, json=payload)
        response.raise_for_status()
        return response.json()
    except requests.exceptions.RequestException as e:
        print(f"Error creating task: {e}")
        return None

def get_task_result(task_id):
    url = f"{API_URL}/getTaskResult"
    payload = {
        "clientKey": API_KEY,
        "taskId": task_id
    }
    start_time = time.time()
    while True:
        try:
            response = requests.post(url, json=payload)
            response.raise_for_status()
            result = response.json()
            
            if result.get("status") == "ready":
                return result
            elif result.get("status") == "failed":
                print(f"Task failed: {result.get('errorDescription')}")
                return result
            
            print("Task processing, waiting...")
            time.sleep(2)
            
            if time.time() - start_time > 120: # 2 minutes timeout
                print("Timeout waiting for task result")
                return None
                
        except requests.exceptions.RequestException as e:
            print(f"Error getting task result: {e}")
            return None

def aws_waf_classification_example():
    print("--- AwsWafClassification Example ---")
    # Replace with actual base64 images
    base64_images = [
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="
    ]
    
    task_payload = {
        "type": "AwsWafClassification",
        "images": base64_images,
        "question": "aws:toy_car:car" # Example question
    }
    
    result = create_task(task_payload)
    if result and result.get("errorId") == 0:
        print(f"Result: {result.get('solution', {}).get('objects')}")
    else:
        print(f"Failed: {result}")

def aws_waf_task_example():
    print("--- AntiAwsWafTask (Token) Example ---")
    task_payload = {
        "type": "AntiAwsWafTaskProxyLess",
        "websiteURL": "https://example.com",
        "awsKey": "AQIDAHjc...",
        "awsIv": "...",
        "awsContext": "..."
    }
    
    task = create_task(task_payload)
    if task and task.get("errorId") == 0:
        task_id = task.get("taskId")
        print(f"Task created, ID: {task_id}")
        result = get_task_result(task_id)
        if result:
            print(f"Cookie: {result.get('solution', {}).get('cookie')}")
    else:
        print(f"Failed to create task: {task}")

if __name__ == "__main__":
    aws_waf_classification_example()
    aws_waf_task_example()
