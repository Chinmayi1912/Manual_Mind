from ai_rag.pdf_utils import extract_pages_from_pdf
from ai_rag.chunking import chunk_text


def prepare_pdf_chunks(pdf_path):
    pages = extract_pages_from_pdf(pdf_path)

    chunks = chunk_text(pages)

    return chunks