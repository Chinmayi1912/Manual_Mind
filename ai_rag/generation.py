import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

MODEL_NAME = os.getenv("GEMINI_MODEL", "gemini-3.8-flash")


def generate_answer(question, retrieved_chunks):

    if not retrieved_chunks:
        return "INSUFFICIENT_EVIDENCE"

    api_key = os.getenv("GEMINI_API_KEY")

    if not api_key:
        return "GENERATION_UNAVAILABLE"

    context = ""

    for index, chunk in enumerate(retrieved_chunks, start=1):
        metadata = chunk["metadata"]

        context += f"""
SOURCE {index}
Manual: {metadata.get('document_name')}
Revision: {metadata.get('revision')}
Page: {metadata.get('page_number')}

Content:
{chunk['text']}
"""

    prompt = f"""
You are a manufacturing manual assistant.

Answer using ONLY the provided manual content.

Rules:
1. Never use outside knowledge.
2. Never invent technical instructions.
3. If evidence is insufficient, reply exactly:
INSUFFICIENT_EVIDENCE
4. Cite sources using [SOURCE 1], [SOURCE 2], etc.
5. Keep the answer clear and concise.

MANUAL CONTENT:
{context}

QUESTION:
{question}
"""

    try:
        client = genai.Client(api_key=api_key)

        response = client.models.generate_content(
            model=MODEL_NAME,
            contents=prompt
        )

        if not response.text:
            return "GENERATION_UNAVAILABLE"

        return response.text.strip()

    except Exception as error:
        print("Gemini generation error:", error)
        return "GENERATION_UNAVAILABLE"