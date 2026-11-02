# ManualMind Backend API

Base URL:

```text
http://127.0.0.1:8000
```

## Login

```http
POST /api/login/
Content-Type: application/json
```

Request:

```json
{
  "username": "engineer1",
  "password": "your-password"
}
```

Response:

```json
{
  "username": "engineer1",
  "role": "ENGINEER"
}
```

## List machines

```http
GET /api/machines/
```

Response:

```json
[
  {
    "machine_id": "M-HP200",
    "model": "HP-200",
    "name": "HP-200"
  },
  {
    "machine_id": "M-AC90",
    "model": "AC-90",
    "name": "AC-90"
  }
]
```

## Upload a manual

```http
POST /api/manuals/
Content-Type: multipart/form-data
```

Fields:

```text
machine_id
document_id
revision
file
```

Only Administrators can upload manuals.

## Ask a question

```http
POST /api/questions/
Content-Type: application/json
```

Request:

```json
{
  "machine_id": "M-HP200",
  "question": "What is the normal operating pressure range?"
}
```

Possible statuses:

```text
ANSWERED
INSUFFICIENT_EVIDENCE
GENERATION_UNAVAILABLE
```

## Engineer history

```http
GET /api/history/me/
```

Engineers can view their own history.

## Supervisor question log

```http
GET /api/supervisor/questions/
```

Only Supervisors can access this endpoint.

## Source response

```json
{
  "document_id": "HP-OPS-01",
  "document_name": "HP200_Operations_Rev1_0.pdf",
  "revision": "1.0",
  "page_number": 2,
  "supporting_passage": "Relevant manual passage.",
  "source_url": "/media/manuals/HP200_Operations_Rev1_0.pdf#page=2"
}
```
