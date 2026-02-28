# 🏠 HostelPro — Complete Setup Guide
### (MySQL Version — Share with your friend / mentor)

---

## 📋 What You Need to Install First

Before running this project, install these **3 things** on the laptop:

| # | Tool | Download Link | Version |
|---|------|--------------|---------|
| 1 | **Node.js** | https://nodejs.org → Click "LTS" | 18 or above |
| 2 | **MySQL** | https://dev.mysql.com/downloads/installer/ | 8.0 |
| 3 | **MySQL Workbench** *(to show DB to mentor)* | Comes with MySQL Installer | — |

> **Windows users:** Use the MySQL Installer (windows) — it installs both MySQL Server and Workbench together in one click.

---

## PART 1 — Install & Setup MySQL

### Step 1.1 — Download MySQL
1. Go to: https://dev.mysql.com/downloads/installer/
2. Click **"Windows (x86, 32-bit), MSI Installer"** (the ~500MB full version)
3. Click **"No thanks, just start my download"**

### Step 1.2 — Install MySQL
1. Run the downloaded `.msi` file
2. Choose **"Developer Default"** setup type → Click **Next**
3. Click **Execute** to install all components
4. On the **"Accounts and Roles"** page:
   - Set **MySQL Root Password** → Use something simple like: `root1234`
   - **⚠️ Remember this password — you will need it!**
5. Keep clicking **Next → Execute → Finish**
6. MySQL Server will start automatically

### Step 1.3 — Verify MySQL is Running
Open **Command Prompt** (search "cmd") and type:
```bash
mysql -u root -p
```
Enter your password → You should see `mysql>` prompt → Type `exit` to quit

---

## PART 2 — Create the Database

### Step 2.1 — Open MySQL Workbench
1. Search "MySQL Workbench" in Start Menu
2. Click on **"Local instance MySQL80"**
3. Enter your root password

### Step 2.2 — Create the Database
In the Query window, type this and press **⚡ Execute** (or Ctrl+Enter):
```sql
CREATE DATABASE hostel_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```
You should see: `1 row(s) affected`

That's it! Database is created. ✅

---

## PART 3 — Setup the Project

### Step 3.1 — Install Node.js
1. Go to https://nodejs.org
2. Download the **LTS** version (green button)
3. Run the installer → keep clicking **Next → Install**
4. Restart your computer after install

### Step 3.2 — Verify Node.js
Open Command Prompt and check:
```bash
node --version    # Should show v18.x.x or higher
npm --version     # Should show 9.x.x or higher
```

### Step 3.3 — Extract the Project
1. Copy the `hostel-management.zip` to your Desktop
2. Right-click → **Extract All** → Extract
3. You will get a folder: `hostel-management`

### Step 3.4 — Configure the Database Connection
1. Open the `hostel-management` folder
2. Find the file named `.env`
   > ⚠️ If you can't see `.env`, enable "Show hidden files" in File Explorer:  
   > View → check "Hidden items"
3. Open `.env` with Notepad
4. Find this line:
   ```
   DATABASE_URL="mysql://root:yourpassword@localhost:3306/hostel_db"
   ```
5. Replace `yourpassword` with **your actual MySQL root password** (e.g., `root1234`)
6. Final result should look like:
   ```
   DATABASE_URL="mysql://root:root1234@localhost:3306/hostel_db"
   ```
7. Save and close the file

---

## PART 4 — Run the Project

Open **Command Prompt** and run these commands **one by one**:

### Step 4.1 — Navigate to Project Folder
```bash
cd Desktop\hostel-management
```

### Step 4.2 — Install Project Dependencies
```bash
npm install
```
> This downloads all required packages. Takes 2-3 minutes. Wait for it to finish.

### Step 4.3 — Generate Prisma Client
```bash
npx prisma generate
```

### Step 4.4 — Create Database Tables
```bash
npx prisma db push
```
> This creates all tables (Students, Rooms, Fees, etc.) inside your MySQL database.
> You should see: `✔ Your database is now in sync with your Prisma schema`

### Step 4.5 — Load Demo Data
```bash
node prisma/seed.js
```
> This fills the database with sample students, rooms, fees, and complaints.
> You should see:
> ```
> 🌱 Seeding database...
> ✅ Database seeded successfully!
> 📋 Login Credentials:
>    Admin: admin@hostel.com / admin123
>    Warden: warden@hostel.com / admin123
> ```

### Step 4.6 — Start the Application
```bash
npm run dev
```
> You should see:
> ```
> ▲ Next.js 14.x.x
> - Local: http://localhost:3000
> ```

### Step 4.7 — Open in Browser
Open any browser (Chrome, Edge) and go to:
```
http://localhost:3000
```

🎉 **The application is running!**

---

## PART 5 — Login & Use the App

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@hostel.com | admin123 |
| **Warden** | warden@hostel.com | admin123 |

---

## PART 6 — Show Database to Mentor in MySQL Workbench

### How to View Tables in Workbench

1. Open **MySQL Workbench**
2. Connect to Local instance
3. On the left panel → expand **hostel_db** → expand **Tables**
4. You will see all tables:
   - `User`
   - `Student`
   - `Room`
   - `Fee`
   - `Complaint`
   - `Visitor`
   - `Notice`

### View Table Data
Right-click any table → **"Select Rows – Limit 1000"**

Or run queries manually:
```sql
USE hostel_db;

-- View all students
SELECT * FROM Student;

-- View all rooms with occupancy
SELECT roomNumber, floor, type, capacity, occupied, status, monthlyRent FROM Room;

-- View fee records
SELECT s.name, s.studentId, f.month, f.amount, f.paidAmount, f.status
FROM Fee f
JOIN Student s ON f.studentId = s.id;

-- View complaints
SELECT s.name, c.title, c.category, c.priority, c.status
FROM Complaint c
JOIN Student s ON c.studentId = s.id;

-- Count summary
SELECT
  (SELECT COUNT(*) FROM Student) AS total_students,
  (SELECT COUNT(*) FROM Room) AS total_rooms,
  (SELECT COUNT(*) FROM Fee WHERE status = 'PENDING') AS pending_fees,
  (SELECT COUNT(*) FROM Complaint WHERE status = 'OPEN') AS open_complaints;
```

---

## 🛑 Stopping the App

Press **Ctrl + C** in the Command Prompt window where `npm run dev` is running.

---

## 🔄 Next Time You Want to Run It

Just open Command Prompt, navigate to folder, and run:
```bash
cd Desktop\hostel-management
npm run dev
```
Then open http://localhost:3000

(You don't need to install anything or seed again — the database stays!)

---

## ❗ Troubleshooting

### Problem: `npm` is not recognized
→ Node.js was not installed properly. Re-install from nodejs.org and restart CMD.

### Problem: Database connection error
→ Check your `.env` file — make sure the password matches your MySQL root password.
→ Make sure MySQL service is running: Search "Services" → find "MySQL80" → Start it.

### Problem: `prisma db push` fails
→ Make sure you created the database first (Step 2.2)
→ Double-check the DATABASE_URL in `.env`

### Problem: Port 3000 already in use
→ Change port: `npm run dev -- -p 3001` and open http://localhost:3001

### Problem: Can't see .env file
→ In File Explorer: View tab → check "Hidden items"

---

## 📁 Project Structure (for your understanding)

```
hostel-management/
├── .env                    ← Database & secret config (edit this)
├── prisma/
│   ├── schema.prisma       ← Database table definitions
│   └── seed.js             ← Demo data loader
├── app/
│   ├── (auth)/login/       ← Login page
│   ├── (dashboard)/        ← All pages (students, rooms, fees...)
│   └── api/                ← Backend API endpoints
├── components/
│   ├── Sidebar.tsx         ← Left navigation
│   └── Header.tsx          ← Top bar
└── lib/
    ├── prisma.ts           ← DB connection
    ├── auth.ts             ← Login/JWT logic
    └── utils.ts            ← Helper functions
```

---

*Made with Next.js 14 + Prisma + MySQL + Tailwind CSS*
