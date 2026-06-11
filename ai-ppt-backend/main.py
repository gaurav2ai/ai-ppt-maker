from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from fastapi.middleware.cors import CORSMiddleware
from google import genai
import requests
import os
from dotenv import load_dotenv
import json
import re
import logging
import time

load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY")
PEXELS_API_KEY = os.getenv("PEXELS_API_KEY")

if not API_KEY:
    raise ValueError(
        "GEMINI_API_KEY not found"
    )

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

client = genai.Client(
    api_key=API_KEY
)

MODELS = [
    "models/gemini-3.1-flash-lite",
    "models/gemini-2.0-flash-lite",
    "models/gemini-2.0-flash",
]

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Prompt(BaseModel):
    topic: str = Field(
        ...,
        min_length=2,
        max_length=200,
    )


def clean_json(text: str):
    text = re.sub(
        r"```json|```",
        "",
        text,
    ).strip()

    start = text.find("[")

    if start == -1:
        return None

    try:
        obj, _ = (
            json.JSONDecoder()
            .raw_decode(
                text,
                start,
            )
        )

        if isinstance(
            obj,
            list,
        ):
            return obj

        return None

    except Exception as e:
        logger.error(
            f"JSON PARSE ERROR: {e}"
        )

        return None


def get_image_url(
    query: str,
) -> str:
    fallback = (
        "https://placehold.co/1200x700?text=AI+Presentation"
    )

    if not PEXELS_API_KEY:
        return fallback

    try:
        response = requests.get(
            "https://api.pexels.com/v1/search",
            headers={
                "Authorization":
                PEXELS_API_KEY
            },
            params={
                "query": query,
                "per_page": 1,
            },
            timeout=8,
        )

        if (
            response.status_code
            != 200
        ):
            return fallback

        data = response.json()

        photos = data.get(
            "photos",
            [],
        )

        if photos:
            return photos[0][
                "src"
            ]["large"]

    except Exception as e:
        logger.error(
            f"PEXELS ERROR: {e}"
        )

    return fallback


def call_gemini(
    topic: str,
):
    prompt = f"""
You are an elite presentation strategist and visual storyteller.

Create a premium presentation on:
"{topic}"

Generate EXACTLY 6 slides.

Each slide must contain:

{{
"title": "string",
"points": ["point"],
"visual_prompt": "string"
}}

RULES:

- titles short and impactful
- 4 to 6 bullet points
- each point max 12 words
- no paragraphs
- no fluff
- modern startup presentation tone
- presentation should flow logically
- cinematic visual prompts
- premium business aesthetic

Return ONLY valid JSON array.
"""

    last_error = None

    for model in MODELS:
        for attempt in range(5):
            try:
                logger.info(
                    f"Trying {model}, attempt {attempt + 1}"
                )

                response = (
                    client.models
                    .generate_content(
                        model=model,
                        contents=prompt,
                    )
                )

                if (
                    response
                    and response.text
                ):
                    return response.text

            except Exception as e:
                last_error = e

                logger.error(
                    f"GEMINI ERROR ({model}): {e}"
                )

                error_text = str(
                    e
                )

                if (
                    "503"
                    in error_text
                    or "429"
                    in error_text
                ):
                    wait = (
                        2
                        * (
                            attempt
                            + 1
                        )
                    )

                    logger.info(
                        f"Retrying in {wait}s..."
                    )

                    time.sleep(
                        wait
                    )

                    continue

                if (
                    "404"
                    in error_text
                ):
                    logger.info(
                        f"Skipping invalid model {model}"
                    )

                    break

                break

    raise HTTPException(
        status_code=503,
        detail="AI service temporarily busy. Please retry shortly.",
    )


def generate_slides(
    topic: str,
):
    try:
        raw = call_gemini(
            topic
        )

        data = clean_json(
            raw
        )

        if not data:
            logger.error(
                f"RAW RESPONSE: {raw}"
            )

            raise HTTPException(
                status_code=502,
                detail="AI returned invalid JSON",
            )

        for slide in data:
            visual = slide.get(
                "visual_prompt",
                topic,
            )

            slide[
                "image"
            ] = get_image_url(
                f"{slide.get('title', '')} {visual}"
            )

        return data

    except HTTPException:
        raise

    except Exception as e:
        logger.error(
            f"SERVER ERROR: {e}"
        )

        raise HTTPException(
            status_code=500,
            detail=str(e),
        )


@app.get("/")
def home():
    return {
        "status": "ready"
    }


@app.post("/generate")
def generate(
    data: Prompt,
):
    slides = (
        generate_slides(
            data.topic
        )
    )

    return {
        "slides": slides
    }


@app.get("/models")
def list_models():
    try:
        models = (
            client.models
            .list()
        )

        return {
            "models": [
                m.name
                for m in models
            ]
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e),
        )