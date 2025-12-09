# ADR-0002: Layered Architecture

## Status
Accepted

## Date
2025-03-09

## Layers

### API Layer (`api/`)
Відповідає за:
- прийом HTTP-запитів
- перетворення запитів у DTO
- повернення відповідей за контрактом OpenAPI

❗ API не містить бізнес-логіки.

---

### Service Layer (`service/`)
Відповідає за:
- бізнес-логіку
- валідацію
- виконання use-case сценаріїв
- мапінг DTO ↔ domain

---

### Domain Layer (`domain/`)
Містить:
- сутності
- бізнес-інваріанти
- правила предметної області

---

## Dependency Rules

✅ api → service → domain  
❌ domain не знає про api  
❌ api не звертається напряму до domain  
❌ api не працює з БД напряму  

