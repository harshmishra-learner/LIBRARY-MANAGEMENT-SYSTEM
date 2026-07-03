# 📚 Library Management System — Spring Boot + React

A full-stack, role-based Library Management System — a modern rebuild of the
classic Java console LMS, this time with a REST API backend and a real
web frontend, deployable to the cloud.

## Tech Stack

- **Backend:** Java 21, Spring Boot 3.3, Spring Security (JWT), Spring Data JPA
- **Database:** MySQL
- **Frontend:** React 18 + TypeScript + Vite + Tailwind CSS + React Router
- **Auth:** JWT-based, 4 roles — Borrower, Clerk, Librarian, Admin

## Features

- **Auth** — Register (Borrower self sign-up) / Login with JWT, role-based route guards
- **Book Management** — CRUD (Librarian/Admin), search by title/author/genre
- **Borrower Management** — self-registration + desk registration by Clerk
- **Checkout / Check-in** — issue & return books, due-date tracking
- **Hold Requests** — reserve a book that's out of stock; auto-marked READY on return
- **Fine System** — auto-calculated on late return (₹5/day, configurable), Clerk collects payment
- **Admin Panel** — create Clerk/Librarian/Admin accounts, view borrowers, system stats
- **Dashboards** — role-specific dashboard for every user type
- **Scheduled Job** — daily cron flips overdue ISSUED transactions to OVERDUE status

## Project Structure

```
lms-project/
├── backend/     Spring Boot REST API (Maven)
└── frontend/    React + TypeScript + Tailwind (Vite)
```

---

## 1. Backend Setup

### Prerequisites
- Java 21 (JDK)
- Maven (or use the included wrapper if you add one)
- MySQL 8 running locally

### Steps

1. Create the database (or let it auto-create — see `application.properties`):
   ```sql
   CREATE DATABASE lms_db;
   ```

2. Edit `backend/src/main/resources/application.properties` with your MySQL
   username/password:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=YOUR_PASSWORD
   ```

3. Run the app:
   ```bash
   cd backend
   mvn spring-boot:run
   ```

4. The API will start at `http://localhost:8080`. On first run, a default
   admin account is seeded:
   ```
   email: admin@lms.com
   password: admin123
   ```
   **Change this password immediately in any real deployment.**

### Key API Endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public (creates Borrower) |
| POST | `/api/auth/login` | Public |
| GET | `/api/books?query=` | Public |
| POST/PUT/DELETE | `/api/books/**` | Librarian, Admin |
| POST | `/api/checkout` | Clerk, Librarian, Admin |
| POST | `/api/checkout/{id}/checkin` | Clerk, Librarian, Admin |
| GET | `/api/checkout/my-history` | Authenticated |
| POST | `/api/holds` | Authenticated (Borrower) |
| GET | `/api/fines/my-fines` | Authenticated |
| PATCH | `/api/fines/collect/{id}` | Clerk, Librarian, Admin |
| POST | `/api/admin/staff?role=CLERK` | Admin |
| GET | `/api/dashboard/stats` | Authenticated |

---

## 2. Frontend Setup

### Prerequisites
- Node.js 18+

### Steps

```bash
cd frontend
npm install
npm run dev
```

The app will run at `http://localhost:5173`. It expects the backend at
`http://localhost:8080` (see `src/api/axios.ts` to change this).

---

## 3. Deployment

- **Backend:** Deploy to Render / Railway. Set env vars for `spring.datasource.*`
  and `jwt.secret` instead of hardcoding them (recommended before going live).
- **Database:** Railway MySQL / PlanetScale / any managed MySQL.
- **Frontend:** Deploy to Vercel / Netlify. Set the API base URL via an
  environment variable and point `src/api/axios.ts` to it.

---

## 4. Resume-Ready Talking Points

- Layered architecture: Controller → Service → Repository → Entity (clean
  separation, easy to test/extend)
- Stateless JWT auth with Spring Security filter chain + role-based
  authorization at the endpoint level
- Scheduled background job (`@Scheduled` cron) for overdue detection —
  demonstrates async/batch processing knowledge
- Transactional integrity on checkout/check-in (`@Transactional`) to avoid
  race conditions on `availableCopies`
- Hold request auto-fulfillment logic on check-in — a real design problem
  solved with clean state transitions

---

## Default Test Flow

1. Login as `admin@lms.com` / `admin123`
2. Go to Admin Panel → create a Librarian and a Clerk account
3. Logout, login as Librarian → add a few books
4. Logout, register as a new Borrower → browse catalog
5. Login as Clerk → checkout a book to that Borrower (use their user ID
   from Admin → Borrowers list)
6. Login as Borrower → see it in "Currently Issued Books"
7. Login as Clerk → check the book back in (try after the due date to see
   a fine get generated)
