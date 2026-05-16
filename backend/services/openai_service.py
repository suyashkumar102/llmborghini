import json
import logging

from groq import AsyncGroq

from config import get_settings
from prompts import build_resume_prompt
from schemas.request import GenerateRequest
from schemas.response import GenerateResponse

logger = logging.getLogger(__name__)
settings = get_settings()


class OpenAIService:
    """
    Groq-powered AI resume generation service.

    Uses Groq's OpenAI-compatible chat completion API
    to generate structured ATS-optimized resume content.
    """

    def __init__(self) -> None:
        self._client = AsyncGroq(
            api_key=settings.groq_api_key
        )

    async def generate(
        self,
        payload: GenerateRequest
    ) -> GenerateResponse:
        """
        Generate structured resume content using Groq LLM.
        """

        system_prompt, user_message = build_resume_prompt(payload)

        logger.info(
            "Calling Groq [model=%s, projects=%d]",
            settings.openai_model,
            len(payload.projects),
        )

        try:
            response = await self._client.chat.completions.create(
                model=settings.openai_model,
                temperature=settings.openai_temperature,
                max_tokens=settings.openai_max_tokens,
                messages=[
                    {
                        "role": "system",
                        "content": system_prompt
                    },
                    {
                        "role": "user",
                        "content": user_message
                    }
                ],
            )

        except Exception as exc:
            logger.error("Groq API error: %s", exc)
            raise

        raw = response.choices[0].message.content or ""

        logger.debug(
            "Groq raw response: %s",
            raw[:300]
        )

        try:
            data = json.loads(raw)

        except json.JSONDecodeError as exc:
            logger.error(
                "Failed to parse Groq JSON response: %s",
                exc
            )

            raise ValueError(
                f"Groq returned non-JSON content: {raw[:200]}"
            ) from exc

        # Add required top-level fields
        data["status"] = "success"
        data["source"] = "groq"

        return GenerateResponse.model_validate(data)