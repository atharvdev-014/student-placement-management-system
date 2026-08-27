# Student Placement Management System (MERN)

A simple and clean **Student Placement Management System** built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js). This project is designed as a **BSc IT college project** and handles student placements, company placement drives, and application tracking with three user roles: **Student**, **Company**, and **Placement Officer/Admin**.

---

## 1. Project Description

The Student Placement Management System is a web application that helps a college manage its campus placement process. It allows students to create profiles, browse placement drives posted by companies, and apply to eligible drives. Companies can post placement drives, view applicants, and shortlist or reject them. A Placement Officer (Admin) oversees the entire process — viewing all students, companies, drives, and applications, and can create/edit/delete drives and update any application's status.

The system enforces simple eligibility rules when a student applies to a drive:
- The student's **CGPA** must meet the drive's minimum CGPA requirement.
- The student's **department** must match the drive's eligible department (if specified).
- The application **deadline** must not have passed.
- A student cannot apply to the **same drive twice**.

---

## 2. Features

### Student
- Register and login
- Create and update profile (name, phone, student ID, department, course, CGPA, skills, resume URL)
- View all active placement drives
- Apply to a placement drive (with eligibility checks)
- View their own applications and statuses
- Cannot apply to the same drive twice

### Company
- Register and login
- Create and update company profile (name, phone, industry, location, website, description)
- Create, edit, and delete placement drives
- View applicants for their drives
- Shortlist, select, or reject applicants

### Placement Officer / Admin
- Login (admin accounts are created via the seed script)
- View dashboard with statistics (total students, companies, drives, applications, selected students)
- View all students
- View all companies
- Create, edit, and delete placement drives
- View all applications
- Update any application's status

### General
- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control (protected routes on both frontend and backend)
- Simple, clean, responsive UI with Tailwind CSS
- Demo seed data included

### Application Statuses
- **Applied** – initial status when a student applies
- **Shortlisted** – company/admin shortlists the student
- **Rejected** – company/admin rejects the student
- **Selected** – company/admin selects the student

---

## 3. Technology Stack

| Layer        | Technology                         |
|--------------|------------------------------------|
| Frontend     | React.js (with Vite), JavaScript   |
| Styling      | Tailwind CSS                       |
| Routing      | React Router DOM                   |
| HTTP Client  | Axios                              |
| Backend      | Node.js, Express.js                |
| Database     | MongoDB (with Mongoose ODM)        |
| Auth         | JWT (jsonwebtoken) + bcryptjs      |
| Package Mgr  | npm                                |

> No TypeScript. No Next.js. No Redux. No Docker. Just a clean, simple MERN project.

---

## 4. Folder Structure

```
project/
├── client/                      # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/          # Reusable components (Navbar, ProtectedRoute, etc.)
│   │   ├── pages/               # Page components
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── student/         # Student pages
│   │   │   ├── company/         # Company pages
│   │   │   └── admin/           # Admin pages
│   │   ├── services/            # Axios API service
│   │   ├── context/             # Auth context
│   │   ├── App.jsx              # Main app with routes
│   │   ├── main.jsx             # Entry point
│   │   └── index.css            # Tailwind + custom styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── .env.example
│
└── server/                      # Backend (Node + Express)
    ├── config/
    │   └── db.js                # MongoDB connection
    ├── controllers/             # Route controllers
    │   ├── authController.js
    │   ├── studentController.js
    │   ├── companyController.js
    │   ├── driveController.js
    │   └── applicationController.js
    ├── middleware/
    │   ├── auth.js              # JWT protect + role authorize
    │   └── error.js             # Error handler
    ├── models/                  # Mongoose models
    │   ├── User.js
    │   ├── Student.js
    │   ├── Company.js
    │   ├── PlacementDrive.js
    │   └── Application.js
    ├── routes/                  # Express routes
    │   ├── authRoutes.js
    │   ├── studentRoutes.js
    │   ├── companyRoutes.js
    │   ├── driveRoutes.js
    │   └── applicationRoutes.js
    ├── seeders/
    │   └── seed.js              # Database seed script
    ├── server.js                # Entry point
    ├── package.json
    └── .env.example
```

---

## 5. MongoDB Setup

You need a running MongoDB instance. You have two options:

### Option A: Local MongoDB
1. Install MongoDB Community Edition from https://www.mongodb.com/try/download/community
2. Start the MongoDB service:
   - **Windows:** `net start MongoDB`
   - **macOS (Homebrew):** `brew services start mongodb-community`
   - **Linux:** `sudo systemctl start mongod`
3. The default local connection string is: `mongodb://127.0.0.1:27017/placement_system`

### Option B: MongoDB Atlas (Cloud)
1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster and a database user
3. Get your connection string, which looks like:
   `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/placement_system`
4. Use this string as your `MONGO_URI` in the `.env` file.

---

## 6. Environment Variables

### Backend (`server/.env`)
Create a `.env` file in the `server/` folder by copying `.env.example`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/placement_system
JWT_SECRET=your_super_secret_key_change_me_in_production
JWT_EXPIRES_IN=7d
```

### Frontend (`client/.env`)
Create a `.env` file in the `client/` folder by copying `.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

> **Note:** If you change the backend `PORT`, update `VITE_API_URL` in the frontend `.env` to match.

---

## 7. Installation Commands

### Prerequisites
- **Node.js** v18 or higher (download from https://nodejs.org/)
- **MongoDB** running (local or Atlas)

### Step 1: Install Backend Dependencies
```bash
cd server
npm install
```

### Step 2: Install Frontend Dependencies
```bash
cd ../client
npm install
```

---

## 8. How to Run the Backend

1. Make sure MongoDB is running.
2. From the `server/` directory:
```bash
cd server
npm run dev
```
   Or for production:
```bash
npm start
```
3. The server starts on `http://localhost:5000` (or the port you set).
4. You should see:
```
✅ MongoDB Connected: 127.0.0.1
🚀 Server running on port 5000
```

---

## 9. How to Run the Frontend

1. From the `client/` directory (in a separate terminal):
```bash
cd client
npm run dev
```
2. Vite starts the dev server on `http://localhost:5173`
3. Open `http://localhost:5173` in your browser.
4. You should see the login page.

> **Important:** Run the backend first, then the frontend. The frontend calls the backend API at the URL defined in `client/.env`.

---

## 10. Seed Command

The seed script creates demo data:
- 1 Admin (Placement Officer)
- 2 Companies
- 5 Students
- 3 Placement Drives
- 6 Applications (with various statuses)

Run the seed script from the `server/` directory:

```bash
cd server
npm run seed
```

You should see output confirming each step, and the demo login credentials printed at the end.

> **Note:** The seed script clears all existing data before inserting fresh demo data. Run it once after starting MongoDB.

---

## 11. Demo Login Credentials

After running the seed script, use these credentials to log in:

### Admin / Placement Officer
| Field    | Value               |
|----------|---------------------|
| Email    | `admin@college.edu` |
| Password | `admin123`          |

### Company 1 — TechNova Solutions
| Field    | Value                    |
|----------|--------------------------|
| Email    | `technova@company.com`   |
| Password | `company123`             |

### Company 2 — DataWorks Analytics
| Field    | Value                     |
|----------|---------------------------|
| Email    | `dataworks@company.com`   |
| Password | `company123`              |

### Students (all use the same password: `student123`)
| Name           | Email                  | Department | CGPA |
|----------------|------------------------|------------|------|
| Aarav Sharma   | `aarav@student.com`    | IT         | 8.5  |
| Diya Patel     | `diya@student.com`     | IT         | 9.1  |
| Rohan Verma    | `rohan@student.com`    | CS         | 7.2  |
| Ananya Iyer    | `ananya@student.com`   | IT         | 8.8  |
| Karan Mehta    | `karan@student.com`    | IT         | 6.5  |

> **Tip:** On the login page, click any demo credential row to auto-fill the form.

### Testing Eligibility
- **Karan Mehta** (CGPA 6.5) cannot apply to drives requiring CGPA ≥ 7.0.
- **Rohan Verma** (CS department) cannot apply to drives restricted to the IT department.
- Students who already applied to a drive will see "Already Applied" and cannot apply again.

---

## API Endpoints

### Authentication
| Method | Endpoint             | Access  | Description              |
|--------|----------------------|---------|--------------------------|
| POST   | `/api/auth/register` | Public  | Register student/company |
| POST   | `/api/auth/login`    | Public  | Login (any role)         |
| GET    | `/api/auth/me`       | Private | Get current user         |

### Students
| Method | Endpoint              | Access   | Description              |
|--------|-----------------------|----------|--------------------------|
| GET    | `/api/students/profile`  | Student | Get own profile          |
| PUT    | `/api/students/profile`  | Student | Update own profile       |
| GET    | `/api/students`          | Admin   | Get all students         |

### Companies
| Method | Endpoint               | Access   | Description              |
|--------|------------------------|----------|--------------------------|
| GET    | `/api/companies/profile` | Company | Get own profile          |
| PUT    | `/api/companies/profile` | Company | Update own profile       |
| GET    | `/api/companies`         | Admin   | Get all companies        |

### Placement Drives
| Method | Endpoint           | Access            | Description                |
|--------|--------------------|-------------------|----------------------------|
| GET    | `/api/drives`      | Private           | Get drives (role-scoped)   |
| GET    | `/api/drives/:id`  | Private           | Get single drive           |
| POST   | `/api/drives`      | Company, Admin    | Create drive               |
| PUT    | `/api/drives/:id`  | Company, Admin    | Update drive               |
| DELETE | `/api/drives/:id`  | Company, Admin    | Delete drive               |

### Applications
| Method | Endpoint                        | Access            | Description                  |
|--------|---------------------------------|-------------------|------------------------------|
| POST   | `/api/applications`             | Student           | Apply to a drive             |
| GET    | `/api/applications/my`          | Student           | Get own applications         |
| GET    | `/api/applications`             | Company, Admin    | Get applications (scoped)    |
| PATCH  | `/api/applications/:id/status`  | Company, Admin    | Update application status    |
| GET    | `/api/applications/stats`       | Admin             | Get dashboard statistics     |

---

## Quick Start Summary

```bash
# 1. Start MongoDB (local)
#    Make sure mongod is running on port 27017

# 2. Setup and run backend
cd server
npm install
cp .env.example .env      # then edit .env if needed
npm run seed              # load demo data
npm run dev               # start backend on port 5000

# 3. Setup and run frontend (new terminal)
cd client
npm install
cp .env.example .env      # then edit .env if backend port differs
npm run dev               # start frontend on port 5173

# 4. Open browser
#    Go to http://localhost:5173 and login with demo credentials
```

---

## Notes

- This is a **college project** and is intentionally simple. It does not include advanced features like analytics dashboards, notifications, email, file uploads, or interview scheduling.
- Passwords are hashed with **bcrypt** and authentication uses **JWT tokens** stored in localStorage.
- The frontend uses **role-based routing** — students, companies, and admins each see different pages and navigation.
- All API routes (except register/login) require a valid JWT token, and role-based middleware enforces permissions.
- Built and tested with Node.js 20, MongoDB 7, React 18, and Vite 5.

---

## License

This project is provided as-is for educational purposes as part of a BSc IT college project.
