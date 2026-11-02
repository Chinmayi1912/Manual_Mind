from ai_rag.ingestion import prepare_pdf_chunks
from ai_rag.metadata import attach_metadata
from ai_rag.vector_store import store_chunks


def ingest_manual(
    pdf_path,
    machine_id,
    document_id,
    document_name,
    revision,
    source_url=None
):
    # Extract and chunk PDF content
    chunks = prepare_pdf_chunks(pdf_path)

    # Attach document and machine metadata
    enriched_chunks = attach_metadata(
        chunks=chunks,
        machine_id=machine_id,
        document_id=document_id,
        document_name=document_name,
        revision=revision,
        source_url=source_url
    )

    # Store chunks in ChromaDB
    stored_count = store_chunks(enriched_chunks)

    return {
        "document_id": document_id,
        "machine_id": machine_id,
        "chunks_created": len(enriched_chunks),
        "chunks_stored": stored_count
    }