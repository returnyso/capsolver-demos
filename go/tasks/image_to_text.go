package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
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

func main() {
	fmt.Println("--- ImageToTextTask Example ---")
	base64Image := "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="

	taskPayload := map[string]interface{}{
		"type": "ImageToTextTask",
		"body": base64Image,
	}

	result, err := createTask(taskPayload)
	if err != nil {
		fmt.Println("Error creating task:", err)
		return
	}

	if result["errorId"].(float64) == 0 {
		solution := result["solution"].(map[string]interface{})
		fmt.Printf("Result: %s\n", solution["text"])
	} else {
		fmt.Println("Failed:", result)
	}
}
