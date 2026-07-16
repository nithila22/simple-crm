# Architecture — Simple Crm

## ER Diagram

```
┌─────────────────────┐
│ Contact             │
├─────────────────────┤
│ id         Integer ││
│ name       String(255│
│ email      String(255│
│ phone      String(50││
│ company    String(255│
│ status     String(50││
│ user_id    Integer ││
│ created_at DateTime││
│ ... (1 more)    │
└─────────────────────┘

┌─────────────────────┐
│ Interactions        │
├─────────────────────┤
│ id         Integer ││
│ type       String(50││
│ date       Date    ││
│ outcome    Text    ││
│ contact_id Integer ││
│ note       String  ││
└─────────────────────┘

┌─────────────────────┐
│ Notes               │
├─────────────────────┤
│ id         Integer ││
│ content    Text    ││
│ timestamp  DateTime││
│ contact_id Integer ││
└─────────────────────┘

┌─────────────────────┐
│ Pipeline            │
├─────────────────────┤
│ id         Integer ││
│ name       String(255│
│ description String  ││
│ stage      String(100│
│ user_id    Integer ││
│ created_at DateTime││
│ updated_at DateTime││
└─────────────────────┘

┌─────────────────────┐
│ User                │
├─────────────────────┤
│ id         Integer ││
│ email      String(255│
│ password_hash String(│
└─────────────────────┘

```

## Backend Architecture

```
FastAPI Application
├── Routing Layer (app/routes/)     → HTTP request handling
├── Service Layer (app/services/)   → Business logic
├── Model Layer (app/models/)       → Database ORM (SQLAlchemy)
├── Schema Layer (app/schemas/)     → Validation (Pydantic v2)
└── Database (app/database.py)      → Session management (SQLite)
```

## Design Patterns

- **Repository pattern**: services own DB queries, routes own HTTP logic
- **Dependency injection**: `get_db` session injected via FastAPI `Depends()`
- **Schema separation**: ORM models never exposed directly; Pydantic schemas serialize responses
- **JWT auth**: Bearer tokens validated via `oauth2_scheme` dependency
