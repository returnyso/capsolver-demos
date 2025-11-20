package main

import (
	"bufio"
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
)

func runExample(scriptName string) {
	fmt.Printf("\nRunning %s...\n", scriptName)
	
	// Assuming tasks are in the 'tasks' subdirectory
	cmd := exec.Command("go", "run", filepath.Join("tasks", scriptName))
	cmd.Stdout = os.Stdout
	cmd.Stderr = os.Stderr
	
	err := cmd.Run()
	if err != nil {
		fmt.Printf("Error running example: %v\n", err)
	}
}

func main() {
	reader := bufio.NewReader(os.Stdin)
	examples := map[string]string{
		"1":  "image_to_text.go",
		"2":  "recaptcha_v2.go",
		"3":  "recaptcha_v3.go",
		"4":  "turnstile.go",
		"5":  "geetest.go",
		"6":  "datadome.go",
		"7":  "aws_waf.go",
		"8":  "mtcaptcha.go",
		"9":  "cloudflare_challenge.go",
		"10": "cloudflare_turnstile.go",
		"11": "vision_engine.go",
	}

	for {
		fmt.Println("\n--- Capsolver Go Demo ---")
		fmt.Println("1. ImageToText")
		fmt.Println("2. ReCaptcha V2 (Token & Classification)")
		fmt.Println("3. ReCaptcha V3 Token")
		fmt.Println("4. Turnstile Token")
		fmt.Println("5. GeeTest Token")
		fmt.Println("6. DataDome Token")
		fmt.Println("7. AWS WAF (Token & Classification)")
		fmt.Println("8. MTCaptcha Token")
		fmt.Println("9. Cloudflare Challenge")
		fmt.Println("10. Cloudflare Turnstile")
		fmt.Println("11. VisionEngine (Voice)")
		fmt.Println("q. Quit")

		fmt.Print("Select an example to run: ")
		input, _ := reader.ReadString('\n')
		choice := strings.TrimSpace(input)

		if strings.ToLower(choice) == "q" {
			break
		}

		if scriptName, ok := examples[choice]; ok {
			runExample(scriptName)
		} else {
			fmt.Println("Invalid selection.")
		}
	}
}
