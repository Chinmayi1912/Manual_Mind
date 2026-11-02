import pymupdf


def extract_pages_from_pdf(pdf_path):
    pages = []

    with pymupdf.open(pdf_path) as document:
        for page_number, page in enumerate(document, start=1):
            text = page.get_text().strip()

            if text:
                pages.append({
                    "page_number": page_number,
                    "text": text
                })

    return pages