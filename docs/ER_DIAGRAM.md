# Entity-Relationship Diagram & Database Schema

Lexicon uses **MongoDB Atlas** via **Mongoose** with three normalized collections (`users`, `submissions`, and `submission_texts`) to enforce ownership, strict per-position uniqueness for the 10 submitted texts, and bounded analysis word counts.

## Mermaid ER Diagram

```mermaid
erDiagram
    users ||--o{ submissions : "creates"
    submissions ||--|{ submission_texts : "contains 10"

    users {
        ObjectId _id PK
        string name "required, 1..80 chars"
        string email UK "required, lowercase, trimmed"
        string passwordHash "required, select: false, bcrypt cost 12"
        Date createdAt "timestamp"
        Date updatedAt "timestamp"
    }

    submissions {
        ObjectId _id PK
        ObjectId userId FK "ref User, required, indexed"
        string analysis "required"
        number analysisWordCount "required, integer 1..100"
        string model "required, LLM model identifier"
        string contentHash "required, sha256(userId + normalized texts)"
        Date createdAt "timestamp"
        Date updatedAt "timestamp"
    }

    submission_texts {
        ObjectId _id PK
        ObjectId submissionId FK "ref Submission, required, indexed"
        number position "required, integer 1..10"
        string content "required"
        number wordCount "required, integer 150..250"
    }
```

> A static SVG rendering is also available at [`docs/er-diagram.svg`](./er-diagram.svg).

## Collection & Constraint Reference

### `users`

| Field | Type | Constraints | Notes |
|---|---|---|---|
| `_id` | `ObjectId` | Primary Key | Auto-generated |
| `name` | `String` | Required, trimmed, length 1–80 | Display name |
| `email` | `String` | Required, lowercase, trimmed, unique | Unique index enforces one account per email |
| `passwordHash` | `String` | Required, `select: false` | `bcryptjs` hash (cost 12); never serialized |
| `createdAt` | `Date` | Auto-managed | Mongoose `timestamps: true` |
| `updatedAt` | `Date` | Auto-managed | Mongoose `timestamps: true` |

**Indexes on `users`:**
- `{ email: 1 }` — **Unique** (fast login lookup & duplicate prevention)

---

### `submissions`

| Field | Type | Constraints | Notes |
|---|---|---|---|
| `_id` | `ObjectId` | Primary Key | Auto-generated |
| `userId` | `ObjectId` | Required, ref `User`, indexed | Owner of the analysis |
| `analysis` | `String` | Required, trimmed | Combined AI analysis text |
| `analysisWordCount` | `Number` | Required, integer, min 1, max 100 | Enforced by Mongoose validator & `enforceWordLimit` |
| `model` | `String` | Required | Exact Gemini model ID used (or cached model) |
| `contentHash` | `String` | Required | SHA-256 hex of `userId` + normalized 10 texts |
| `createdAt` | `Date` | Auto-managed | Used for reverse-chronological history |
| `updatedAt` | `Date` | Auto-managed | Mongoose `timestamps: true` |

**Indexes on `submissions`:**
- `{ userId: 1 }` — Single-field index on owner reference
- `{ userId: 1, createdAt: -1 }` — Compound index for paginated `GET /api/analyses` history
- `{ userId: 1, contentHash: 1 }` — Compound index for idempotent/cache lookup on identical 10-text submissions

---

### `submission_texts`

| Field | Type | Constraints | Notes |
|---|---|---|---|
| `_id` | `ObjectId` | Primary Key | Auto-generated |
| `submissionId` | `ObjectId` | Required, ref `Submission`, indexed | Parent submission |
| `position` | `Number` | Required, integer, min 1, max 10 | 1-based slot index (`01`..`10`) |
| `content` | `String` | Required | Normalized submitted text |
| `wordCount` | `Number` | Required, integer, min 150, max 250 | Validated server-side before persistence |

**Indexes on `submission_texts`:**
- `{ submissionId: 1 }` — Single-field index for loading all 10 texts of a submission
- `{ submissionId: 1, position: 1 }` — **Unique compound index** preventing duplicate positions per submission
