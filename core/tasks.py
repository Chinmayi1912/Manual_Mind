from celery import shared_task


@shared_task
def test_background_task():
    return "Hello! Celery background task is working."


@shared_task
def process_document(document_id):
    from core.models import Document
    from core.rag_utils import ingest_pdf

    try:
        document = Document.objects.get(id=document_id)

        chunks = ingest_pdf(
            document.file.path,
            document_id=document.id
        )

        return {
            "status": "success",
            "document_id": document_id,
            "chunks_created": chunks
        }

    except Document.DoesNotExist:
        return {
            "status": "error",
            "message": "Document not found"
        }
