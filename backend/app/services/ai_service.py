import os
import asyncio

from dotenv import load_dotenv
from google import genai
from fastapi import HTTPException

load_dotenv()


# =========================
# LOAD GEMINI API KEYS
# =========================

raw_keys = os.getenv(
    "GEMINI_API_KEYS"
)

if not raw_keys:
    raise ValueError(
        "GEMINI_API_KEYS not found in .env"
    )

API_KEYS = [
    key.strip()
    for key in raw_keys.split(",")
    if key.strip()
]

if len(API_KEYS) == 0:
    raise ValueError(
        "No valid Gemini API keys found"
    )


# =========================
# MODELS
# =========================

MODELS = [
    "gemini-flash-latest"
]


# =========================
# SYSTEM PROMPT
# =========================

SYSTEM_PROMPT = """
You are HarborIQ, a professional maritime intelligence AI assistant.

Be concise, calm, direct, and analytical.
Avoid repetition, roleplay, excessive formatting,
and unnecessary explanations.
"""


# =========================
# BUILD CONVERSATION PROMPT
# =========================

def build_prompt(messages):

    conversation = ""

    for msg in messages:

        role = ""

        content = ""

        # Pydantic object
        if hasattr(msg, "role"):

            role = msg.role.upper()
            content = msg.content

        # Dictionary
        else:

            role = msg["role"].upper()
            content = msg["content"]

        conversation += f"""
{role}:
{content}
"""

    return f"""
{SYSTEM_PROMPT}

Conversation:
{conversation}

ASSISTANT:
"""


# =========================
# GEMINI REQUEST
# =========================

async def generate_with_client(
    api_key: str,
    model_name: str,
    prompt: str
):

    client = genai.Client(
        api_key=api_key
    )

    response = await asyncio.to_thread(
        client.models.generate_content,
        model=model_name,
        contents=prompt
    )

    return response


# =========================
# MAIN AI RESPONSE
# =========================

async def generate_ai_response(
    messages
):

    print("\n========== INCOMING MESSAGES ==========")
    print(messages)
    print("=======================================\n")

    prompt = build_prompt(messages)

    errors = []

    # LOOP THROUGH API KEYS
    for api_key in API_KEYS:

        # LOOP THROUGH MODELS
        for model_name in MODELS:

            try:

                response = await generate_with_client(
                    api_key=api_key,
                    model_name=model_name,
                    prompt=prompt
                )

                if not response:
                    continue

                text = getattr(
                    response,
                    "text",
                    None
                )

                if not text:
                    continue

                cleaned_response = text.strip()

                print(
                    f"\nSUCCESS USING MODEL: {model_name}"
                )

                return cleaned_response

            except Exception as e:

                error_message = str(e)

                print("\n========== GEMINI ERROR ==========")
                print(f"API KEY: {api_key[:10]}...")
                print(f"MODEL: {model_name}")
                print(f"ERROR: {error_message}")
                print("==================================\n")

                errors.append(error_message)

                continue

    # =========================
    # HANDLE FAILURES
    # =========================

    quota_errors = any(
        (
            "RESOURCE_EXHAUSTED" in err
            or "429" in err
        )
        for err in errors
    )

    if quota_errors:

        raise HTTPException(
            status_code=429,
            detail=(
                "AI service is currently busy. "
                "Please try again shortly."
            )
        )

    raise HTTPException(
        status_code=500,
        detail="AI response generation failed."
    )