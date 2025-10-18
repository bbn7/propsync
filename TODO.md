Project Name: PropSync
---

### 🗂️ **File: `TODO.md`**

```markdown
# 🏗️ Real Estate Management System – Development & Deployment Plan

This file tracks all development milestones, tasks, and AWS setup steps.

---

## 📍 Phase 1 – Local Setup (MacBook)

### ✅ Environment Setup
- [x] Install Node.js (via Homebrew)
- [x] Install PostgreSQL locally
- [x] Install Git
- [x] Create a project folder `real_estate_mgmt`
- [x] Initialize Git repository

### 🧩 Folder Structure
```

real_estate_mgmt/
├── backend/
├── frontend/
├── scripts/
├── .env
├── package.json
└── README.md

````

---

## ⚙️ Phase 2 – Backend Setup (Node.js + Express + Prisma + PostgreSQL)

### ✅ Initialize Backend
- [x] Run `npm init -y`
- [x] Install dependencies:
  ```bash
  npm install express cors dotenv prisma @prisma/client bcrypt jsonwebtoken nodemailer node-cron multer
  npm install --save-dev nodemon
  ```

* [x] Initialize Prisma ORM:

  ```bash
  npx prisma init
  ```
* [x] Configure PostgreSQL connection in `.env`:

  ```
  DATABASE_URL="postgresql://postgres:password@localhost:5432/realestate"
  ```

### 🗄️ Prisma Schema Models

* [x] Define models:

  * User (Admin, Accountant, Tenant)
  * Property
  * Contract
  * Invoice
  * Notification

### 🚀 API Endpoints

* [x] Auth routes (register/login)
* [x] CRUD for Properties
* [x] CRUD for Contracts
* [x] Rent Calculation (auto based on Annual Rent)
* [x] File upload for contract PDFs (using Multer)
* [x] Scheduled alerts for expiring contracts (using node-cron)
* [x] Email notifications (via NodeMailer)

---

## 💻 Phase 3 – Frontend Setup (React + Vite + TailwindCSS)

### ✅ Initialize Frontend

* [ ] Run:

  ```bash
  npm create vite@latest frontend -- --template react
  cd frontend
  npm install
  npm install axios react-router-dom recharts
  npm install -D tailwindcss postcss autoprefixer
  npx tailwindcss init -p
  ```

### 🧱 Frontend Structure

```
frontend/
 ├── src/
 │   ├── components/
 │   ├── pages/
 │   ├── hooks/
 │   ├── api/
 │   └── App.jsx
 └── tailwind.config.js
```

### 🧩 Key Pages

* [x] Dashboard (KPIs + charts)
* [x] Properties list
* [x] Contracts management
* [x] Invoices
* [x] Tenant login portal

---

## ☁️ Phase 4 – AWS Free Tier Deployment

### 🖥️ EC2 (Backend)

* [ ] Create Ubuntu 24.04 EC2 instance (t2.micro)
* [ ] Install Node.js, Git, and PostgreSQL client
* [ ] Clone project repo
* [ ] Set environment variables in `.env`
* [ ] Use `pm2` or `systemctl` to keep API running
* [ ] Enable inbound rules for port 5000

### 🗃️ RDS (PostgreSQL)

* [ ] Create PostgreSQL instance under free tier
* [ ] Set security group to allow EC2 access
* [ ] Update `DATABASE_URL` in backend `.env`

### 🪣 S3 (Storage)

* [ ] Create S3 bucket `realestate-contracts`
* [ ] Enable public access for PDFs (optional)
* [ ] Configure AWS SDK in backend for file uploads

### 📤 Frontend (Vercel or S3 Hosting)

* [ ] Deploy React app on Vercel (recommended free hosting)
* [ ] Set environment variables for backend API URL

---

## 🧠 Phase 5 – Enhancements

* [ ] Add profitability tracker per property
* [ ] Add user activity logs (auditing)
* [ ] Add PDF invoice generator
* [ ] Integrate SMS alerts via AWS SNS
* [ ] Add password reset flow
* [ ] Add role-based dashboards
* [ ] Enable CloudWatch logging for EC2

---

## 🧾 Notes

* Backend port: `5000`
* Frontend dev port: `5173`
* Default AWS region: `me-south-1` (Bahrain)
* Node version: `>=20`
* PostgreSQL version: `>=15`

---

## ✅ Final Checks

* [x] Test backend API locally
* [x] Test frontend build locally
* [ ] Deploy backend to EC2
* [ ] Deploy frontend to Vercel
* [ ] Connect both and test live endpoints
* [ ] Backup database using AWS automated snapshots

```

