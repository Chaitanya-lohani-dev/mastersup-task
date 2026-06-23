# MastersUp Student Onboarding App

A React Native application built with Expo and Supabase that provides Google Authentication, student onboarding, and personalized dashboard functionality.

## Features

### Authentication

* Google OAuth Login using Supabase Auth
* Secure user session management
* Automatic login persistence

### Student Onboarding

* Full Name collection
* Course selection

  * M.Tech
  * M.Sc
  * MBA
  * MCA
* Exam selection based on course

  * GATE
  * CUET PG
  * IIT JAM
  * CAT
  * XAT
  * NIMCET
* Subject selection
* Target year selection

### Dashboard

* Personalized welcome screen
* Displays selected:

  * Course
  * Exam
  * Subject
  * Target Year

### Database

* Supabase integration
* User onboarding data storage
* Real-time cloud database

---

## Tech Stack

### Frontend

* React Native
* Expo
* Expo Router
* TypeScript

### Backend / Database

* Supabase
* Supabase Authentication
* PostgreSQL (via Supabase)

### Authentication

* Google OAuth
* Supabase Auth

---

## Project Structure

```text
src/
├── app/
│   ├── index.tsx
│   ├── onboarding.tsx
│   ├── dashboard.tsx
│   └── _layout.tsx
│
├── lib/
│   └── supabase.ts
│
├── components/
├── constants/
└── hooks/
```

---

## Environment Variables

Create a `.env` file in the root directory.

```env
EXPO_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL

EXPO_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

---

## Supabase Setup

1. Create a Supabase project.
2. Enable Google Authentication.
3. Create a `users` table.
4. Add your Google OAuth credentials.
5. Configure redirect URLs.

Example users table:

```sql
create table users (
  id bigint generated always as identity primary key,
  name text,
  course text,
  exam text,
  subject text,
  target_year text,
  created_at timestamp default now()
);
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/mastersup-student-onboarding.git
```

Move into the project directory:

```bash
cd mastersup-student-onboarding
```

Install dependencies:

```bash
npm install
```

Run the project:

```bash
npm run web
```

---

## Demo Flow

```text
Google Login
      ↓
Onboarding
      ↓
Course Selection
      ↓
Exam Selection
      ↓
Subject Selection
      ↓
Target Year Selection
      ↓
Save to Supabase
      ↓
Dashboard
```

---

## Notes

This project was developed as part of a technical assignment for MastersUp.

The application has been tested primarily using Expo Web due to Expo Go SDK compatibility differences across Android devices.

Recommended command for review:

```bash
npm run web
```

---

## Future Improvements

* Dashboard data fetched directly from Supabase
* User profile management
* Logout functionality
* Progress tracking
* Exam-specific recommendations
* Mock test integration
* Analytics dashboard

---

## Author

**Chaitanya Lohani**

Backend & Infrastructure Engineer

* React Native
* Node.js
* Express.js
* PostgreSQL
* Supabase
* Docker
* System Design

GitHub: https://github.com/chaitanya-lohani
