from google import genai
from google.genai import types
from django.conf import settings
import chromadb
from sentence_transformers import SentenceTransformer
from core.pdf_utils import extract_text_from_pdf
def chunk_text(text, chunk_size=500, overlap=50):
    chunks = []

    start = 0

    while start < len(text):
        end = start + chunk_size

        chunk = text[start:end].strip()

        if chunk:
            chunks.append(chunk)

        start += chunk_size - overlap

    return chunks
# Store the vector database permanently
chroma_client = chromadb.PersistentClient(path="chroma_db")

# Create or access the PDF collection
collection = chroma_client.get_or_create_collection(
    name="pdf_knowledge"
)
# Load the sentence transformer model
embedding_model = SentenceTransformer("all-MiniLM-L6-v2")
client = genai.Client(
    api_key=settings.GEMINI_API_KEY
)
# Read PDF, split text, generate embeddings and store them
def ingest_pdf(pdf_path, document_id):
    text = extract_text_from_pdf(pdf_path)

    chunks = chunk_text(text)

    if not chunks:
        return 0

    embeddings = embedding_model.encode(chunks).tolist()

    ids = [
        f"document_{document_id}_chunk_{i}"
        for i in range(len(chunks))
    ]

    collection.upsert(
        ids=ids,
        documents=chunks,
        embeddings=embeddings
    )

    return len(chunks)
def search_pdf(question, n_results=3):

    query_embedding = embedding_model.encode(question).tolist()

    results = collection.query(
        query_embeddings=[query_embedding],
        n_results=n_results
    )

    return results["documents"][0]
# Generate an answer using PDF context and Gemini
def create_rag_answer(question):
    

    relevant_chunks = search_pdf(question)

    if not relevant_chunks:
        return "The answer was not found in the PDF."

    context = "\n\n".join(relevant_chunks)

    prompt = f"""
You are a PDF-based AI assistant.

STRICT RULES:
1. Answer using ONLY the information in the PDF context.
2. Read the context carefully before answering.
3. Answer the user's exact question directly.
4. Never ask the user for the course name or subject.
5. Never provide generic textbook or lab-report answers.
6. Do not invent information.
7. If the answer is missing from the context,
   say: "The answer was not found in the PDF."

PDF CONTEXT:
{context}

USER QUESTION:
{question}

Provide a short, direct answer.
"""

   

    response = client.models.generate_content(
        model="gemini-3.5-flash",
        contents=prompt,
        config=types.GenerateContentConfig(
            temperature=0
        )
    )

    return response.text