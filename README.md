# Job Application Tracker (MERN Stack)

A MERN stack application designed to organize, manage, and analyze a job application pipeline. Built with React (Vite), Express.js, MongoDB (Mongoose), and JWT authentication.

## Project Overview

This application helps track job applications throughout the hiring lifecycle.

### Core Features:
- JWT Authentication: Secure user registration and login with tokens stored in localStorage.
- Hiring Stage Enforcement: Progression rules prevent skipping stages (Applied -> Screening -> Interview -> Offer). Any application can be set to Closed at any time.
- Dashboard Stats: Real-time calculation of response rate, total applications, and counters for each hiring stage.
- Follow-up Alerts: Highlight indicating applications that require follow-up.
- Search & Filter: Debounced search (300ms) by company/role and filtering by status.
- UI Details: Toggle visibility for password fields, custom delete confirmation dialog, and dark/light mode toggle.

### Tech Stack:
- Frontend: React (Vite), Formik, Yup, React Icons
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- State Management: React Context (Auth/Toast) and useReducer (Applications)
- Styling: Custom Vanilla CSS

## Prerequisites

To run this application locally, you will need:
1. Node.js (version v18.0.0 or higher)
2. MongoDB (local Community Server running on port 27017 or a MongoDB Atlas URI)

## Local Setup & Run Instructions

### 1. Install Dependencies
Open a terminal in the project root directory and run:

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the `/server` directory and another in the `/client` directory.

#### Backend Configuration (`/server/.env`):
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/jobtracker
JWT_SECRET=supersecretjwtkey123456!
NODE_ENV=development
```

#### Frontend Configuration (`/client/.env`):
```env
VITE_API_URL=http://localhost:5000/api
```

## Environment Variables Reference

### Backend (`/server/.env`)
- PORT: The port number on which the API server runs. Defaults to 5000.
- MONGO_URI: The MongoDB connection string. Default points to local database server (mongodb://localhost:27017/jobtracker).
- JWT_SECRET: Secret key used to sign and verify JSON Web Tokens.
- NODE_ENV: Mode of the application (development or production).

### Frontend (`/client/.env`)
- VITE_API_URL: The URL of the backend API. Default is http://localhost:5000/api.

## Run the Application

### Start MongoDB
Ensure MongoDB is running locally.

### Start the Backend
```bash
cd server
npm run dev
```
The backend server will start on port 5000.

### Start the Frontend
```bash
cd client
npm run dev
```
The frontend application will start on port 5173. Navigate to http://localhost:5173.

## Assumptions and Limitations

### Assumptions:
- Stage Progression: The hiring flow is assumed to follow a linear sequence: Applied -> Screening -> Interview -> Offer. Skipping stages is blocked by the UI, but any application can be closed at any point.
- Auth Lifecycle: User tokens are saved client-side in localStorage and expire after 24 hours.

### Limitations:
- Local Storage reliance: The selected UI theme (light or dark mode) is saved in local browser storage and does not sync to the database.
- File Attachments: Uploading resumes or cover letters is not supported.
- Single Active Session: Multiple active logins for the same user account are not tracked or invalidated.
- Notification System: Overdue follow-up reminders are displayed visually on the dashboard and do not trigger email notifications.
