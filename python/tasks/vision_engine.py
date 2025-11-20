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

def vision_engine_example():
    print("--- VisionEngine (Generic) Example ---")
    # Example for Voice Recognition (if supported via VisionEngine as surmised)
    # or just another generic classification
    
    # Replace with actual base64 audio
    base64_audio = "UklGRi..." 
    
    task_payload = {
        "type": "VisionEngine",
        "module": "common_voice", # or 'recaptcha_voice'
        "body": base64_audio
    }
    
    result = create_task(task_payload)
    if result and result.get("errorId") == 0:
        print(f"Result: {result.get('solution', {}).get('text')}")
    else:
        print(f"Failed: {result}")

if __name__ == "__main__":
    vision_engine_example()
