# Roadmap

## Phase 1: Core API & Serializers
**Goal:** Build the REST API endpoints and serializers for the foundational models.
- Create serializers for CustomUser, Hospital, Doctor, Symptom, etc.
- Build viewsets and routers for the API endpoints.
- Ensure authentication endpoints (OTP) are functional.

## Phase 2: PostGIS Geo-Search & Symptom Matching
**Goal:** Implement the specialized business logic for spatial search and rule-based matching.
- Endpoint for `/hospitals/nearby` with `Distance` annotation.
- Endpoint for `/symptoms/match` to map symptoms to specialists.

## Phase 3: Appointments & Concurrency
**Goal:** Implement the atomic booking logic.
- Booking wizard flow (`/appointments/book`).
- Atomic transactions (`select_for_update()`) to prevent double-booking.
- Waitlist management.

## Phase 4: Celery Background Tasks & Notifications
**Goal:** Add asynchronous processing for slots and alerts.
- Setup Celery beat for nightly `generate_slots`.
- Twilio integration for SMS alerts.
- Email integration via SendGrid.

## Phase 5: Admin & SOS Features
**Goal:** Finalize emergency routing and backend management.
- Complete the `/sos` endpoint logic.
- Customize Django Admin for managing hospitals, doctors, and symptoms.
