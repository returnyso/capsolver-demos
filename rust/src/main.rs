use std::io::{self, Write};
use std::process::Command;

fn run_example(bin_name: &str) {
    println!("\nRunning {}...", bin_name);
    let output = Command::new("cargo")
        .args(&["run", "--bin", bin_name])
        .output()
        .expect("Failed to execute command");

    println!("{}", String::from_utf8_lossy(&output.stdout));
    eprintln!("{}", String::from_utf8_lossy(&output.stderr));
}

fn main() {
    let examples = vec![
        ("1", "image_to_text"),
        ("2", "recaptcha_v2"),
        ("3", "recaptcha_v3"),
        ("4", "turnstile"),
        ("5", "geetest"),
        ("6", "datadome"),
        ("7", "aws_waf"),
        ("8", "mtcaptcha"),
        ("9", "cloudflare_challenge"),
        ("10", "cloudflare_turnstile"),
        ("11", "vision_engine"),
    ];

    loop {
        println!("\n--- Capsolver Rust Demo ---");
        println!("1. ImageToText");
        println!("2. ReCaptcha V2 (Token & Classification)");
        println!("3. ReCaptcha V3 Token");
        println!("4. Turnstile Token");
        println!("5. GeeTest Token");
        println!("6. DataDome Token");
        println!("7. AWS WAF (Token & Classification)");
        println!("8. MTCaptcha Token");
        println!("9. Cloudflare Challenge");
        println!("10. Cloudflare Turnstile");
        println!("11. VisionEngine (Voice)");
        println!("q. Quit");

        print!("Select an example to run: ");
        io::stdout().flush().unwrap();

        let mut choice = String::new();
        io::stdin().read_line(&mut choice).unwrap();
        let choice = choice.trim();

        if choice.eq_ignore_ascii_case("q") {
            break;
        }

        if let Some((_, bin_name)) = examples.iter().find(|(key, _)| *key == choice) {
            run_example(bin_name);
        } else {
            println!("Invalid selection.");
        }
    }
}
