import re

from ai_rag.vector_store import retrieve_chunks
from ai_rag.generation import generate_answer


def build_source_url(source_url, page_number):
    if not source_url:
        return None

    return f"{source_url}#page={page_number}"


def answer_question(question: str, machine_id: str) -> dict:

    # Step 1: Validate input
    if not isinstance(question, str) or not question.strip():
        raise ValueError("Question cannot be empty")

    if not isinstance(machine_id, str) or not machine_id.strip():
        raise ValueError("Machine ID is required")

    # Step 2: Retrieve machine-specific manual content
    chunks = retrieve_chunks(
        question=question,
        machine_id=machine_id,
        top_k=5
    )

    # Step 3: Handle missing evidence
    if not chunks:
        return {
            "status": "INSUFFICIENT_EVIDENCE",
            "answer": "The available manuals do not contain enough information to answer this question.",
            "sources": []
        }

    # Step 4: Generate answer
    answer = generate_answer(question, chunks)

    if answer == "GENERATION_UNAVAILABLE":
        return {
            "status": "GENERATION_UNAVAILABLE",
            "answer": "AI answer generation is temporarily unavailable. Please try again.",
            "sources": []
        }

    if not answer or "INSUFFICIENT_EVIDENCE" in answer:
        return {
            "status": "INSUFFICIENT_EVIDENCE",
            "answer": "The available manuals do not contain enough information to answer this question.",
            "sources": []
        }

    # Step 5: Extract citation numbers
    cited_numbers = {
        int(number)
        for number in re.findall(r"\[SOURCE\s+(\d+)\]", answer)
    }

    # Step 6: Reject missing or invalid citations
    if not cited_numbers or any(
        number < 1 or number > len(chunks)
        for number in cited_numbers
    ):
        return {
            "status": "INSUFFICIENT_EVIDENCE",
            "answer": "The generated answer contains invalid or unverifiable source citations.",
            "sources": []
        }

    # Step 7: Prepare cited source information
    sources = []

    for number in sorted(cited_numbers):
        chunk = chunks[number - 1]
        metadata = chunk["metadata"]

        page_number = metadata.get("page_number")
        source_url = metadata.get("source_url")

        sources.append({
            "document_id": metadata.get("document_id"),
            "document_name": metadata.get("document_name"),
            "revision": metadata.get("revision"),
            "page_number": page_number,
            "supporting_passage": chunk["text"],
            "source_url": build_source_url(
                source_url,
                page_number
            )
        })

    # Step 8: Return final answer and citations
    return {
        "status": "ANSWERED",
        "answer": answer,
        "sources": sources
    }