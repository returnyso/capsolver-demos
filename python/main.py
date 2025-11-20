import sys
from tasks.image_to_text import image_to_text_example
from tasks.recaptcha_v2 import recaptcha_v2_task_example, recaptcha_v2_classification_example
from tasks.recaptcha_v3 import recaptcha_v3_task_example
from tasks.turnstile import turnstile_task_example
from tasks.geetest import geetest_task_example
from tasks.datadome import datadome_task_example
from tasks.aws_waf import aws_waf_task_example, aws_waf_classification_example
from tasks.mtcaptcha import mtcaptcha_task_example
from tasks.cloudflare_challenge import cloudflare_challenge_task_example
from tasks.cloudflare_turnstile import cloudflare_turnstile_task_example
from tasks.vision_engine import vision_engine_example

def main():
    examples = {
        "1": ("ImageToText", image_to_text_example),
        "2": ("ReCaptcha V2 Token", recaptcha_v2_task_example),
        "3": ("ReCaptcha V2 Classification", recaptcha_v2_classification_example),
        "4": ("ReCaptcha V3 Token", recaptcha_v3_task_example),
        "5": ("Turnstile Token", turnstile_task_example),
        "6": ("GeeTest Token", geetest_task_example),
        "7": ("DataDome Token", datadome_task_example),
        "8": ("AWS WAF Token", aws_waf_task_example),
        "9": ("AWS WAF Classification", aws_waf_classification_example),
        "10": ("MTCaptcha Token", mtcaptcha_task_example),
        "11": ("Cloudflare Challenge", cloudflare_challenge_task_example),
        "12": ("Cloudflare Turnstile", cloudflare_turnstile_task_example),
        "13": ("VisionEngine (Voice)", vision_engine_example),
    }

    while True:
        print("\n--- Capsolver Python Demo ---")
        for key, (name, _) in examples.items():
            print(f"{key}. {name}")
        print("q. Quit")
        
        choice = input("Select an example to run: ")
        
        if choice.lower() == 'q':
            break
            
        if choice in examples:
            name, func = examples[choice]
            print(f"\nRunning {name}...")
            try:
                func()
            except Exception as e:
                print(f"An error occurred: {e}")
            input("\nPress Enter to continue...")
        else:
            print("Invalid selection.")

if __name__ == "__main__":
    main()
