MediHub — Data Flow Overview

Purpose

This document describes the end-to-end data flow for the MediHub web application (frontend ⇄ backend ⇄ database), covering authentication, typical user actions (appointments, prescriptions, labs, pharmacy, billing), real-time updates, error handling, and security considerations.

Actors

- Browser / Frontend (React + Vite)
- API Server (REST or GraphQL)
- Database (Postgres recommended)
- Auth service / Token store
- Background workers / jobs (optional)
- External services: payment gateway, email/SMS, file storage (S3), analytics

High-level flow (single request)

1. User action in UI → event handler in React component.
2. UI updates optimistic state (optional) and calls service function (Axios / fetch).
3. Client sends HTTP(S) request to API server with auth credentials (Bearer JWT or cookie).
4. Server authenticates/authorizes the request, validates payload.
5. Server executes business logic, opens DB transaction when multiple writes needed.
6. Database commits changes; server returns response (200/201/4xx/5xx) with JSON payload.
7. Client receives response, updates React state and UI; shows success/error.
8. If real-time updates required, server emits event via WebSocket/Socket.IO or pushes message to message broker (Redis, Kafka) and worker updates subscribers.

Core design principles

- Single source of truth: server-side data is authoritative. Client keeps a local cache (React state) for responsiveness.
- Idempotency: use idempotency keys for multi-step requests (payments, create+notify) to avoid duplicates.
- Transactions: group related DB writes in ACID transactions.
- Validation: both client-side and server-side validation.
- Audit logs: every sensitive action writes to audit_logs with user id, action, timestamp.

Detailed flows

1) Authentication (Login / Refresh)
- Frontend: user submits credentials → `POST /api/auth/login`.
- Server: validate credentials → if valid, issue access token (short-lived JWT) + refresh token (httpOnly cookie or DB stored). Log event.
- DB: optional `sessions` or `refresh_tokens` table stores refresh token, user_id, expiry.
- Client: stores access token in memory (or secure storage) and sets cookie for refresh; attaches Bearer token to subsequent API calls.
- Token refresh: client calls `POST /api/auth/refresh` with refresh token cookie → server validates and returns new access token.

2) Load Dashboard / Protected Routes
- Route guard: frontend checks token or calls `GET /api/auth/me` to fetch user profile & role.
- Server returns user object + permissions.
- Frontend renders role-specific components and calls role-specific endpoints (appointments, patients, inventory).

3) Create Appointment (example write flow)
- Frontend: user fills appointment form → `POST /api/appointments` with patient_id, doctor_id, datetime.
- Server: authenticate & authorize (receptionist or patient), validate slot availability.
- DB: begin transaction → insert appointment record, optionally create initial bill record, update resource availability → commit.
- Post-action: send notification (email/SMS) via background job; emit real-time event for doctor UI.
- Frontend: receive 201 response, update local list; optimistic UI may be reconciled with server response.

4) Create Prescription
- Frontend: doctor creates prescription → `POST /api/prescriptions` with items (medicine_id, dosage, duration).
- Server: auth check, validate medicines exist and check inventory (optional reservation).
- DB: insert prescription & items; if integrate with pharmacy, create dispense request.
- Post-action: notify pharmacist (real-time) and patient (email); add audit log.

5) Lab Request & Results
- Doctor: `POST /api/lab-requests` → server stores request.
- Lab technician: queries `/api/lab-requests?status=pending` and updates status to `in_progress` → `PATCH /api/lab-requests/:id`.
- Lab results: on completion, technician uploads result (file to S3) and writes `lab_results` record (json + file url).
- Server: marks request completed, optionally notifies patient/doctor; emits real-time update.

6) Pharmacy & Inventory
- Pharmacist lists prescriptions → `GET /api/prescriptions?status=pending`.
- When dispensing: server reduces `inventory.quantity` inside transaction. If quantity < reorder_level, create `reorder_alert` record.
- All inventory changes are logged with `inventory_logs`.

7) Billing & Payments
- Generate bill: `POST /api/bills` (link to appointment/prescription/tests).
- Payment: client calls payment gateway; on success, server records payment in `payments` table and updates bill status.
- Use webhooks from gateway to confirm payments server-side (verify signature) and mark transactions reliably.

Real-time updates

- Use WebSockets (Socket.IO) or server-sent events for:
  - Appointment check-ins
  - New lab requests / results
  - Prescription dispense requests
  - Low stock alerts
- Flow: API handler triggers a message to WS server or pub/sub system; server broadcasts to clients subscribed by role or resource channel (e.g., `doctor:{id}`, `pharmacy`, `lab`).

Error handling & retries

- Client: show friendly error messages for 4xx; for transient 5xx, allow retry (with exponential backoff).
- Server: return structured errors `{ code, message, details }`.
- For important background tasks (email, PDF generation), use a job queue (Bull, RabbitMQ) with retries and dead-letter queue.

Security considerations

- Use HTTPS everywhere.
- Store refresh tokens in httpOnly secure cookies or store in DB linked to user and device.
- Hash passwords with bcrypt/argon2.
- Implement RBAC server-side: never rely on frontend role checks for authorization.
- Sanitize and validate all incoming data.
- Audit sensitive actions (view/update PII, payments).
- Rate-limit login endpoints and sensitive APIs.

Data modeling & consistency tips

- Use UUIDs for public IDs.
- Use separate role-specific profile tables (doctor_profiles, patient_profiles) if many role attributes exist.
- Use `jsonb` for flexible result payloads (lab results), but index with GIN if you query inside JSON.
- Use foreign keys and transactions for multi-step operations.

Backup, monitoring & observability

- Backups: daily snapshot + point-in-time recovery for production Postgres.
- Monitoring: track API latencies, DB slow queries, error rates.
- Logs: structured logs with request IDs and user IDs; centralize in ELK/Datadog.

API examples (short)

- Login: `POST /api/auth/login` → { email, password }
- Me: `GET /api/auth/me` → returns { id, name, role }
- Appointments list: `GET /api/appointments?doctor_id=...&date=...`
- Create appointment: `POST /api/appointments` → { patient_id, doctor_id, scheduled_at }
- Create lab request: `POST /api/lab-requests` → { appointment_id, test_type }

Next steps / Deliverables I can produce

- A diagram (Mermaid) showing sequence flows for auth, appointment creation, and lab results.
- A ready-to-use `schema.prisma` for Postgres + seed script.
- Express + Prisma backend scaffold with auth endpoints and sample migrations.

If you'd like, I can now generate a Mermaid sequence diagram or a Prisma schema file — which one should I create next?
