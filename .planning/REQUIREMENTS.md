# Requirements

## Core Objective
Deliver a full-stack Django web app for hospital discovery, symptom-based specialist matching, appointment booking, and emergency SOS functionality.

## Table Stakes (Must Have)
- [ ] User authentication with OTP (phone/email)
- [ ] Hospital and Doctor database with PostGIS spatial location
- [ ] Symptom category mapping to specific specialists
- [ ] Appointment booking flow with atomic slot locking
- [ ] Emergency SOS one-tap feature mapping to the nearest ER
- [ ] Asynchronous background tasks (Celery) for slots and notifications

## Differentiators
- [ ] PostGIS geo-spatial radius search for hospitals
- [ ] Fallback specialist logic for symptoms
- [ ] Real-time SMS notifications via Twilio
