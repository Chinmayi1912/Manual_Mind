# 🏭 Manual Mind – AI-Powered Manufacturing Manual Assistant

**Manual Mind** is an AI-powered assistant designed to simplify the process of understanding and accessing information from manufacturing machine manuals. It uses Retrieval-Augmented Generation (RAG) to provide relevant, context-based answers to technical questions.

## 🚀 Project Overview

Manufacturing machine manuals often contain large amounts of technical information, making it difficult and time-consuming to find specific details.

Manual Mind addresses this challenge by allowing users to ask questions in natural language and receive answers based on the content of manufacturing manuals.

## ✨ Key Features

- **PDF Processing:** Extracts information from manufacturing manuals.
- **Semantic Search:** Finds relevant information based on the meaning of user queries.
- **AI-Powered Responses:** Generates context-aware answers using Gemini API.
- **RAG Architecture:** Combines document retrieval with generative AI.
- **Vector Search:** Uses ChromaDB to store and retrieve document embeddings.
- **Technical Assistance:** Helps users quickly access relevant information from machine documentation.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Python | Core programming language |
| Django | Backend framework |
| Django REST Framework | API development |
| Google Gemini API | AI-powered answer generation |
| Sentence Transformers | Text embeddings |
| ChromaDB | Vector database |
| PostgreSQL | Relational database |
| Docker | Containerization |
| Redis | Supporting backend services |

## ⚙️ How It Works

1. **Document Processing:** Manufacturing manuals are provided in PDF format.
2. **Text Extraction:** Relevant text is extracted from the documents.
3. **Text Embedding:** Sentence Transformers converts text into numerical embeddings.
4. **Vector Storage:** Embeddings are stored in ChromaDB.
5. **Semantic Retrieval:** User questions are matched with relevant document sections.
6. **AI Response Generation:** Retrieved information is passed to Gemini to generate relevant answers.

## 🏗️ System Architecture

```text
          User
            |
            v
      Ask a Question
            |
            v
     Django REST API
            |
            v
      Query Embedding
            |
            v
         ChromaDB
            |
            v
    Relevant Context
            |
            v
       Gemini API
            |
            v
     Generated Answer
            |
            v
           User
```

## 🎯 Project Objective

To make technical documentation more accessible through AI, reducing the time and effort required to search through lengthy manufacturing manuals.

## 🔮 Future Enhancements

- Support for multiple manufacturing equipment manuals.
- Improved document retrieval accuracy.
- Multilingual manual support.
- Voice-based question answering.
- Integration with additional AI models.

## 🏆 Project Information

- **Event:** MRIT Hackathon – Round 1
- **Project Name:** Manual Mind
- **Domain:** Artificial Intelligence, Machine Learning and RAG

---

*Manual Mind – Making Manufacturing Knowledge Easier to Access.*
