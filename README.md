# 🏠 HostelPro — Hostel Management System (MySQL)

Full-stack hostel management app built with **Next.js 14**, **Prisma + MySQL**, **Tailwind CSS**, and **JWT Auth**.

## Quick Start

> See **SETUP_GUIDE.md** for the detailed step-by-step walkthrough.

### Requirements
- Node.js 18+
- MySQL 8.0 running locally

### Steps
```bash
# 1. Edit .env — set your MySQL password
DATABASE_URL="mysql://root:YOUR_PASSWORD@localhost:3306/hostel_db"

# 2. Install & setup
npm install
npx prisma generate
npx prisma db push
node prisma/seed.js

# 3. Run
npm run dev
```

Open: http://localhost:3000

**Login:** admin@hostel.com / admin123

## Features
- Dashboard with live stats & charts
- Student management (CRUD)
- Room management with visual grid
- Fee & payment tracking
- Complaints system
- Notice board
- Visitor log

