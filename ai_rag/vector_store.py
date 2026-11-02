import chromadb
from pathlib import Path


# Always use the project's main chroma_db folder
BASE_DIR = Path(__file__).resolve().parent.parent


def get_vector_collection():
    client = chromadb.PersistentClient(
        path=str(BASE_DIR / "chroma_db")
    )

    collection = client.get_or_create_collection(
        name="machine_manuals"
    )

    return collection


def store_chunks(chunks):
    if not chunks:
        return 0

    collection = get_vector_collection()

    ids = [chunk["id"] for chunk in chunks]
    documents = [chunk["text"] for chunk in chunks]
    metadatas = [chunk["metadata"] for chunk in chunks]

    document_ids = {
        metadata["document_id"] for metadata in metadatas
    }

    if len(document_ids) != 1:
        raise ValueError("Chunks must belong to one document")

    document_id = next(iter(document_ids))

    # Remove old chunks belonging to this document
    collection.delete(
        where={"document_id": document_id}
    )

    # Store the latest version
    collection.upsert(
        ids=ids,
        documents=documents,
        metadatas=metadatas
    )

    return len(ids)


def retrieve_chunks(question, machine_id, top_k=5):
    if not machine_id:
        raise ValueError("machine_id is required")

    collection = get_vector_collection()

    results = collection.query(
        query_texts=[question],
        n_results=top_k,
        where={"machine_id": machine_id}
    )

    retrieved_chunks = []

    if not results["ids"] or not results["ids"][0]:
        return retrieved_chunks

    for chunk_id, text, metadata, distance in zip(
        results["ids"][0],
        results["documents"][0],
        results["metadatas"][0],
        results["distances"][0]
    ):
        retrieved_chunks.append({
            "id": chunk_id,
            "text": text,
            "metadata": metadata,
            "distance": distance
        })

    return retrieved_chunks