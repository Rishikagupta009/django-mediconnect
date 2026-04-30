# MediConnect — Hospital Appointment System

MediConnect is a premium, real-time healthcare platform designed to streamline hospital discovery, appointment booking, and patient-doctor communication. Built with a high-performance Django/Channels backend and a stunning glassmorphic React/Vite frontend.

## ✨ Key Features

- **🛡️ Secure OTP Authentication**: Passwordless login using email-based OTP.
- **🏥 Hospital Discovery**: Search and discover hospitals by specialty, availability, and services.
- **📅 Smart Booking Wizard**: 3-step appointment scheduling with real-time slot validation.
- **💬 Real-time Consultation**: Live chat rooms with doctors powered by WebSockets.
- **🚨 SOS Emergency System**: Instant emergency alert trigger with geolocation and automated hospital matching.
- **📊 Patient Dashboard**: Unified view of upcoming appointments, health stats, and recent chats.
- **⚡ Background Tasks**: Automated appointment reminders and alert processing via Celery & Redis.

## 🛠️ Technology Stack

- **Backend**: Python 3.12, Django 5.x, Django REST Framework, Django Channels (WebSockets)
- **Frontend**: React 19, Vite, Vanilla CSS (Custom Glassmorphic Design System)
- **Database**: PostgreSQL with PostGIS for location-based services
- **Caching/Broker**: Redis
- **Task Queue**: Celery & Celery Beat
- **Containerization**: Docker & Docker Compose

## 🚀 Getting Started

### Prerequisites

- Docker & Docker Compose
- Node.js (for local frontend development)

### Running the Project (Docker)

The easiest way to run the entire stack is using Docker Compose:

```bash
docker compose -f docker/docker-compose.yml up --build
```

- **Backend API**: [http://localhost:8000/api/](http://localhost:8000/api/)
- **Admin Portal**: [http://localhost:8000/admin/](http://localhost:8000/admin/)
- **WebSocket Gateway**: `ws://localhost:8000/ws/`

### Running Frontend Locally

For the best development experience with HMR:

```bash
cd client
npm install
npm run dev
```

The frontend will be available at [http://localhost:5173](http://localhost:5173).

## 📁 Project Structure

- `hospital_system/`: Core Django application and backend modules.
- `client/`: React/Vite frontend application.
- `docker/`: Docker configuration files and environment setup.

## 🔒 Security

- JWT/Token-based authentication for REST and WebSockets.
- HSTS and secure cookie configurations enabled.
- Parameterized queries and CSRF protection.

## 📄 License

This project is licensed under the MIT License.# django-mediconnect
