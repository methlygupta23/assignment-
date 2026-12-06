# Lexicon — Text Analyzer App

Ten texts in. One sharp analysis out.

A full-stack web application where an authenticated user submits **exactly 10 texts** (150–250 words each) and receives **one AI-generated combined analysis** strictly capped at **100 words**, along with a paginated history of past analyses.

> This README is an initial skeleton created during repository setup and will be completed with architecture diagrams, full setup steps, API tables, screenshots, and assumptions once all phases are built and verified.

## Planned Architecture

- **Frontend (`client/`):** React + Vite + TypeScript, React Router, Tailwind CSS v4, shadcn/ui (new-york style), React Hook Form + Zod, Sonner.
- **Backend (`server/`):** Node.js + Express + TypeScript, Zod validation, Mongoose + MongoDB Atlas, JWT (HS256) + bcryptjs, Google Gemini (`@google/genai`), Swagger UI (`/api-docs`).
- **Docs (`docs/`):** [ER Diagram & Schema](./docs/ER_DIAGRAM.md), Deployment Guide (upcoming).
