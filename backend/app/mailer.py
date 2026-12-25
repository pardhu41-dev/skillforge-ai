import os
import logging
from pathlib import Path
import httpx
from dotenv import load_dotenv

logger = logging.getLogger("uvicorn")

# Load environment variables from .env file
backend_dir = Path(__file__).resolve().parent.parent
env_path = backend_dir / ".env"
if env_path.exists():
    load_dotenv(dotenv_path=env_path)
else:
    load_dotenv()

RESEND_API_URL = "https://api.resend.com/emails"


def send_otp_email(to_email: str, otp: str) -> bool:
    api_key = os.getenv("RESEND_API_KEY", "").strip()
    from_address = os.getenv("RESEND_FROM", "onboarding@resend.dev").strip() or "onboarding@resend.dev"

    if not api_key:
        logger.warning(
            f"RESEND_API_KEY not configured. Skipping email delivery for {to_email} (dev OTP: {otp})."
        )
        print(f"[SkillForge Mailer DEV] OTP for {to_email}: {otp}", flush=True)
        return False

    html_content = f"""
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <style>
            body {{ font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #090d16; color: #f8fafc; margin: 0; padding: 40px 20px; }}
            .container {{ max-width: 480px; margin: 0 auto; background: #1e293b; border-radius: 20px; padding: 36px 28px; border: 1px solid #334155; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); }}
            .brand {{ font-size: 26px; font-weight: 800; color: #ffffff; text-align: center; margin-bottom: 24px; }}
            .brand-accent {{ color: #f5c63c; }}
            .title {{ font-size: 18px; font-weight: 700; color: #f8fafc; text-align: center; margin-bottom: 8px; }}
            .subtitle {{ font-size: 14px; color: #94a3b8; text-align: center; margin-bottom: 28px; line-height: 1.5; }}
            .otp-container {{ background: #0f172a; border: 1px solid #f5c63c; border-radius: 14px; padding: 20px; text-align: center; margin-bottom: 24px; }}
            .otp-code {{ font-size: 38px; font-weight: 800; letter-spacing: 10px; color: #f5c63c; font-family: 'Courier New', Courier, monospace; margin: 0; }}
            .expiry-note {{ font-size: 13px; color: #f59e0b; text-align: center; font-weight: 600; margin-bottom: 20px; display: block; }}
            .footer {{ text-align: center; font-size: 12px; color: #64748b; margin-top: 32px; border-top: 1px solid #334155; padding-top: 20px; line-height: 1.5; }}
          </style>
        </head>
        <body>
          <div class="container">
            <div class="brand">SkillForge <span class="brand-accent">AI</span></div>
            <div class="title">Verification Code</div>
            <div class="subtitle">Use the 6-digit OTP code below to verify your login identity:</div>
            <div class="otp-container">
              <div class="otp-code">{otp}</div>
            </div>
            <span class="expiry-note">Note: This code expires in 5 minutes.</span>
            <div class="footer">
              If you did not request this verification code, please ignore this email.<br>
              &copy; SkillForge AI Platform. All rights reserved.
            </div>
          </div>
        </body>
        </html>
        """

    text_content = f"Your SkillForge AI Verification Code is: {otp}\n\nNote: This code expires in 5 minutes."

    payload = {
        "from": f"SkillForge AI <{from_address}>",
        "to": [to_email],
        "subject": "Your SkillForge AI Verification Code",
        "html": html_content,
        "text": text_content,
    }

    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
    }

    try:
        response = httpx.post(RESEND_API_URL, json=payload, headers=headers, timeout=10.0)
        if 200 <= response.status_code < 300:
            logger.info(f"Successfully sent OTP email to {to_email} via Resend")
            return True
        logger.error(
            f"Resend API error ({response.status_code}) sending OTP to {to_email}: {response.text}"
        )
        return False
    except Exception as exc:
        logger.error(f"Failed to send OTP email to {to_email} via Resend: {exc}")
        return False
