package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"time"
)

const (
	API_KEY = "YOUR_API_KEY"
	API_URL = "https://api.capsolver.com"
)

func createTask(taskPayload map[string]interface{}) (map[string]interface{}, error) {
	payload := map[string]interface{}{
		"clientKey": API_KEY,
		"task":      taskPayload,
	}
	jsonPayload, _ := json.Marshal(payload)

	resp, err := http.Post(API_URL+"/createTask", "application/json", bytes.NewBuffer(jsonPayload))
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	body, _ := io.ReadAll(resp.Body)
	var result map[string]interface{}
	json.Unmarshal(body, &result)
	return result, nil
}

func getTaskResult(taskId string) (map[string]interface{}, error) {
	payload := map[string]interface{}{
		"clientKey": API_KEY,
		"taskId":    taskId,
	}
	jsonPayload, _ := json.Marshal(payload)

	startTime := time.Now()
	for {
		resp, err := http.Post(API_URL+"/getTaskResult", "application/json", bytes.NewBuffer(jsonPayload))
		if err != nil {
			return nil, err
		}
		defer resp.Body.Close()

		body, _ := io.ReadAll(resp.Body)
		var result map[string]interface{}
		json.Unmarshal(body, &result)

		status, _ := result["status"].(string)
		if status == "ready" {
			return result, nil
		} else if status == "failed" {
			fmt.Printf("Task failed: %v\n", result["errorDescription"])
			return result, nil
		}

		fmt.Println("Task processing, waiting...")
		time.Sleep(2 * time.Second)

		if time.Since(startTime) > 2*time.Minute {
			fmt.Println("Timeout waiting for task result")
			return nil, nil
		}
	}
}

func main() {
	fmt.Println("--- GeeTestTask (Token) Example ---")
	taskPayload := map[string]interface{}{
		"type":       "GeeTestTaskProxyLess",
		"websiteURL": "https://www.geetest.com/en/demo",
		"gt":         "022397c99c9f646f6477822485f30404",
		"challenge":  "12345678abc90123d45678ef90123a456",
	}

	task, err := createTask(taskPayload)
	if err != nil {
		fmt.Println("Error creating task:", err)
		return
	}

	if task["errorId"].(float64) == 0 {
		taskId := task["taskId"].(string)
		fmt.Printf("Task created, ID: %s\n", taskId)
		result, err := getTaskResult(taskId)
		if err != nil {
			fmt.Println("Error getting task result:", err)
			return
		}
		if result != nil {
			solution := result["solution"].(map[string]interface{})
			fmt.Printf("Challenge: %v\n", solution["challenge"])
			fmt.Printf("Validate: %v\n", solution["validate"])
			fmt.Printf("Seccode: %v\n", solution["seccode"])
		}
	} else {
		fmt.Println("Failed to create task:", task)
	}
}
