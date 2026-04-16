# Employee Attendance Portal

A full-stack web application to manage employee attendance, including check-in/check-out, timesheet tracking, and leave management.

---

## Tech Stack

* **Frontend:** React.js
* **Backend:** Node.js (Express.js)
* **Database:** PostgreSQL
* **ORM:** Sequelize
* **Authentication:** JWT (Token-based)

---

## Features

* User Login with JWT authentication
* Check-in / Check-out system
* Timesheet with date filtering
* Leave application and tracking
* Session expires after 15 minutes
* Prevent multiple check-ins per day

---

## Prerequisites (Install These First)

Make sure the following are installed on your system:

1. **Node.js** (v16 or above)
    https://nodejs.org/

2. **PostgreSQL**
    https://www.postgresql.org/download/

3. **pgAdmin**
    https://www.pgadmin.org/

---

## Database Setup

1. Open PostgreSQL / pgAdmin
2. Create a new database:

```
attendance_db
```

3. Open Query Tool and run the file:

```
database.sql
```

 This will:

* Create all tables
* Insert default user

---

## Default Login

```
Username: admin  
Password: 1234
```

---

## Backend Setup

1. Open terminal:

```
cd backend
```

2. Install dependencies:

```
npm install
```

3. Start backend server:

```
node server.js
```

 Server will run at:

```
http://localhost:5000
```

---

## Frontend Setup

1. Open new terminal:

```
cd frontend
```

2. Install dependencies:

```
npm install
```

3. Start frontend:

```
npm start
```

 App will open at:

```
http://localhost:3000
```

---

## Authentication & Session

* JWT token is generated on login
* Token expires after **15 minutes**
* On expiry:

  * User is automatically logged out
  * Redirected to login page

---

## Project Structure

```
attendance-app/
│
├── backend/
├── frontend/
├── database.sql
└── README.md
```

---

## Notes

* Make sure PostgreSQL is running before starting backend
* Update DB credentials in backend if needed (`db.js` or `config.json`)
* Do NOT include `node_modules` in submission

---

## How It Works

1. User logs in
2. Token is generated
3. User can:

   * Check in / Check out
   * View timesheet
   * Apply for leave
4. Data is stored in PostgreSQL
5. Session expires automatically after 15 minutes

---

## Conclusion

This project demonstrates a complete full-stack application with authentication, database integration, and real-world functionality.

---
