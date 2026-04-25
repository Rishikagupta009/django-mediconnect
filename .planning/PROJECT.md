# Project context

## What This Is

Hospital Appointment System: A full-stack Django web app for hospital discovery, symptom-based specialist matching, appointment booking, and emergency SOS functionality.
Key features include PostGIS for geo-search, Celery for asynchronous reminders/slot generation, and Twilio for SMS notifications.

## Core Value

Connect patients to the right medical specialists quickly (via symptom matching) and facilitate emergency care (SOS routing to nearest hospital) with robust asynchronous scheduling.

## Context

The initial scaffolding is complete. We have initialized the core Django apps: `accounts`, `hospitals`, `symptoms`, `appointments`, `emergency`, `reviews`, `notifications`, `locations` and implemented all foundational database models (including PostGIS features for location matching and OTP support for authentication). The next steps involve building out the API, business logic, background tasks, and admin interface.

## Requirements

### Validated

- ✓ [App Initialization] — 8 Django apps correctly scaffolded
- ✓ [Database Models] — Models defined for all apps including PostGIS `PointField` for locations

### Active

- [ ] [REST API] — Implement endpoints for symptom matching, geo-search, and appointments.
- [ ] [Celery Tasks] — Background generation of slots and notifications.
- [ ] [Django Admin] — Configure admin for managing hospitals and doctors.

### Out of Scope

- [Docker Migration Verification] — Skipped currently because Docker is not running in the current environment.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| PostGIS for Geo-Search | Need to find nearest hospitals and ERs efficiently | Included in Hospital models |
| AbstractUser with custom email login | Simplifies the authentication flow | Implemented in CustomUser |

---
*Last updated: 2026-04-25 after initialization*
