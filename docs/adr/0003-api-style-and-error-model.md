# ADR-0003: API Style and Error Model

## Status
Accepted

## Date
2025-03-09

## API Style
Система використовує REST-архітектуру з наступними принципами:
- ресурсний підхід (`/products`)
- стандартні HTTP-методи (GET, POST, PUT, PATCH, DELETE)
- коди статусів відповідають специфікації HTTP

---

## Error Response Format (єдиний формат помилки)

```json
{
  "error": "ValidationError",
  "code": "TITLE_REQUIRED",
  "details": [
    {
      "field": "title",
      "message": "Title is required"
    }
  ]
}
