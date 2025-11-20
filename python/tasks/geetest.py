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

def geetest_task_example():
    print("--- GeeTestTask (Token) Example ---")
    # Note: Geetest requires dynamic parameters (gt, challenge) which usually change per request
    task_payload = {
        "type": "GeeTestTaskProxyLess",
        "websiteURL": "https://www.geetest.com/en/demo",
        "gt": "022397c99c9f646f6477822485f30404",
        "challenge": "12345678abc90123d45678ef90123a456"
    }
    
    task = create_task(task_payload)
    if task and task.get("errorId") == 0:
        task_id = task.get("taskId")
        print(f"Task created, ID: {task_id}")
        result = get_task_result(task_id)
        if result:
            print(f"Challenge: {result.get('solution', {}).get('challenge')}")
            print(f"Validate: {result.get('solution', {}).get('validate')}")
            print(f"Seccode: {result.get('solution', {}).get('seccode')}")
    else:
        print(f"Failed to create task: {task}")

if __name__ == "__main__":
    geetest_task_example()
