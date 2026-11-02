def attach_metadata(
    chunks,
    machine_id,
    document_id,
    document_name,
    revision,
    source_url=None
):
    enriched_chunks = []

    for index, chunk in enumerate(chunks):
        metadata = {
            "machine_id": machine_id,
            "document_id": document_id,
            "document_name": document_name,
            "revision": revision,
            "page_number": chunk["page_number"]
        }

        # Add PDF URL when provided by Django
        if source_url:
            metadata["source_url"] = source_url

        enriched_chunks.append({
            "id": f"{document_id}_chunk_{index}",
            "text": chunk["text"],
            "metadata": metadata
        })

    return enriched_chunks