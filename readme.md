# 📚 Online Library Management System (OLMS)

### A Complete Full-Stack Digital Library Management Solution

**Online Library Management System (OLMS)** হলো একটি আধুনিক Full-Stack Web Application, যা লাইব্রেরির বই, লেখক, ক্যাটাগরি, শিক্ষার্থী এবং বই ইস্যু ও রিটার্নের কার্যক্রম ডিজিটালভাবে পরিচালনা করার জন্য তৈরি করা হয়েছে।

এই সিস্টেমের মাধ্যমে একজন Admin সম্পূর্ণ লাইব্রেরি পরিচালনা করতে পারবেন এবং শিক্ষার্থীরা নিজেদের অ্যাকাউন্ট থেকে লাইব্রেরির বই খুঁজতে, ইস্যু করা বইয়ের তথ্য দেখতে এবং জরিমানার হিসাব জানতে পারবেন।

প্রজেক্টটি তৈরি করা হয়েছে **React, Tailwind CSS, DaisyUI, Node.js, Express.js এবং MySQL** ব্যবহার করে।

---

## 📑 Table of Contents

1. [Project Overview](#-project-overview)
2. [Project Objectives](#-project-objectives)
3. [Technology Stack](#-technology-stack)
4. [System Features](#-system-features)
5. [User Roles & Permissions](#-user-roles--permissions)
6. [System Architecture](#-system-architecture)
7. [Database Design](#-database-design)
8. [Project Structure](#-project-structure)
9. [System Requirements](#-system-requirements)
10. [Installation & Setup](#-installation--setup)
11. [Environment Configuration](#-environment-configuration)
12. [Demo Login Credentials](#-demo-login-credentials)
13. [How to Use](#-how-to-use)
14. [Security & Data Protection](#-security--data-protection)
15. [Troubleshooting](#-troubleshooting)
16. [Future Improvements](#-future-improvements)
17. [License & Credits](#-license--credits)

---

## 🎯 Project Overview

- **Project Name:** Online Library Management System (OLMS)
- **Project Type:** Full-Stack Web Application
- **Architecture:** Client-Server Architecture
- **Database:** MySQL
- **Development Environment:** XAMPP

এই সিস্টেমের মাধ্যমে একটি লাইব্রেরির দৈনন্দিন কার্যক্রম একটি কেন্দ্রীয় ওয়েব অ্যাপ্লিকেশন থেকে পরিচালনা করা যায়।

এখানে দুটি প্রধান User Portal রয়েছে:

- **Admin Portal:** লাইব্রেরির সম্পূর্ণ কার্যক্রম নিয়ন্ত্রণ ও পরিচালনা করার জন্য।
- **Student Portal:** বইয়ের তথ্য, ইস্যু করা বই, প্রোফাইল এবং জরিমানার হিসাব দেখার জন্য।

---

## 🎯 Project Objectives

এই প্রজেক্ট তৈরির প্রধান উদ্দেশ্যগুলো হলো:

- লাইব্রেরির কার্যক্রম ডিজিটাল করা।
- বইয়ের তথ্য কেন্দ্রীয় Database-এ সংরক্ষণ করা।
- বই ইস্যু ও রিটার্ন প্রক্রিয়া সহজ করা।
- শিক্ষার্থীদের জন্য আলাদা Online Portal তৈরি করা।
- বইয়ের Availability সহজে যাচাই করার ব্যবস্থা করা।
- শিক্ষার্থীদের বই ফেরত দেওয়ার ইতিহাস সংরক্ষণ করা।
- বই ফেরত দিতে দেরি হলে জরিমানার হিসাব সংরক্ষণ করা।
- Admin-এর মাধ্যমে শিক্ষার্থীদের অ্যাকাউন্ট নিয়ন্ত্রণ করা।
- নিরাপদ Authentication ও Role-Based Access Control নিশ্চিত করা।

---

## 🛠️ Technology Stack

এই প্রজেক্টে ব্যবহৃত প্রযুক্তিগুলো নিচে দেওয়া হলো।

### Frontend

| Technology | Purpose |
|---|---|
| HTML5 | Webpage Structure |
| CSS3 | Styling |
| JavaScript | Application Logic |
| React 18 | User Interface |
| Vite | Development Server & Build Tool |
| Tailwind CSS | Utility-Based Styling |
| DaisyUI | UI Components |
| Lucide Icons | Interface Icons |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript Runtime |
| Express.js | Backend Framework |
| mysql2/promise | MySQL Database Connection |
| JWT | User Authentication |
| bcryptjs | Password Hashing |
| dotenv | Environment Configuration |

### Database & Development Tools

| Technology | Purpose |
|---|---|
| MySQL | Relational Database |
| XAMPP | Local MySQL Server |
| phpMyAdmin | Database Management |
| Visual Studio Code | Code Editor |
| Postman | API Testing |

---

## ✨ System Features

### 1. Authentication & Account Management

#### Student Authentication

- Student ID অথবা Email দিয়ে Login।
- Password-Based Authentication।
- নতুন Student Registration।
- Automatic Unique Student ID Generation।
- Password Recovery।
- Student Profile Update।
- Password Change।

#### Automatic Student ID Generation

নতুন শিক্ষার্থী Registration করলে Database Transaction ব্যবহার করে স্বয়ংক্রিয়ভাবে একটি Unique Student ID তৈরি হয়।

উদাহরণ:

- `SID007`
- `SID008`
- `SID009`

Registration সম্পন্ন হওয়ার পর Student তার নতুন ID দেখতে পাবে।

#### Password Recovery

পাসওয়ার্ড ভুলে গেলে Student নিচের তথ্য যাচাই করে নতুন Password সেট করতে পারবে:

- Student ID
- Email Address
- Mobile Number

#### Admin Authentication

- আলাদা Admin Login Panel।
- JWT-Based Authentication।
- Admin-Only Protected Routes।
- Admin Password Change।

---

### 2. Student Portal

#### Student Dashboard

Student Login করার পর নিজের Dashboard দেখতে পারবে। Dashboard-এ থাকবে:

- Total Library Books
- My Issued Books
- Books Not Returned Yet

#### Listed Books

লাইব্রেরির সকল বইয়ের তালিকা দেখা যাবে। প্রতিটি বইয়ের তথ্য:

- Book Title
- Author Name
- Category
- ISBN
- Book Price
- Availability Status

বইয়ের Status:

- **Available**
- **Issued**

#### My Issued Books

শিক্ষার্থীরা নিজেদের ইস্যু করা বইয়ের বিস্তারিত তথ্য দেখতে পারবে। এখানে থাকবে:

- Book Name
- Issue Date
- Return Date
- Return Status
- Fine Amount (USD)

Return Status:

- **Returned**
- **Not Returned Yet**

#### Account Management

Student নিজের Account থেকে নিচের কাজগুলো করতে পারবে:

- Name Update
- Mobile Number Update
- Email Update
- Password Change

#### Smart Search & Pagination

- Instant Table Search
- Book Search
- Author Search
- ISBN Search
- Category-Based Information
- Pagination (প্রতি পেজে 5, 10, 25 অথবা 50টি Data দেখার সুবিধা)

---

### 3. Admin Portal

#### Admin Dashboard

Admin Dashboard-এ লাইব্রেরির গুরুত্বপূর্ণ Statistics দেখা যাবে:

- Books Listed
- Books Not Returned Yet
- Registered Users
- Authors Listed
- Listed Categories

#### Manage Categories

- Add New Category
- Edit Category
- Activate Category
- Deactivate Category
- Delete Category

#### Manage Authors

- Add New Author
- View Authors
- Update Author Information
- Delete Author

#### Manage Books

Book Information:

- Book Title
- Category
- Author
- ISBN
- Price

Available Actions:

- Add New Book
- View Books
- Edit Book
- Delete Book

#### Book Issue & Return Management

এটি সিস্টেমের অন্যতম গুরুত্বপূর্ণ Feature।

**Issue Book**

- Student ID দিয়ে Student Search।
- Student Name যাচাই।
- Student Account Active কি না যাচাই।
- Available Book নির্বাচন।
- Book Issue।
- Database-এ Issue Record সংরক্ষণ এবং বইয়ের Status `Issued` হিসেবে আপডেট।

**Return Book**

- Issued Book নির্বাচন।
- Return Date প্রদান।
- প্রয়োজনে Fine Amount (USD) নির্ধারণ।
- Return Status `Returned` হিসেবে আপডেট।
- বইয়ের Availability পুনরায় `Available` হিসেবে আপডেট।

#### Manage Registered Students

- সকল নিবন্ধিত শিক্ষার্থীর তালিকা দেখা।
- Student Account Active/Inactive (Block/Unblock) করা।
- শিক্ষার্থীর ইস্যু করা বইয়ের ইতিহাস দেখা।

---

## 👥 User Roles & Permissions

| Feature / Action | Admin | Student |
|---|---|---|
| Login / Logout | ✅ | ✅ |
| Self Registration | ❌ | ✅ |
| Password Recovery | ❌ | ✅ |
| Manage Categories & Authors | ✅ | ❌ |
| Add / Edit / Delete Books | ✅ | ❌ |
| View Listed Books & Search | ✅ | ✅ |
| Issue & Return Books | ✅ | ❌ |
| Manage Fine Amount | ✅ | View Only |
| Activate / Deactivate Students | ✅ | ❌ |
| View Own Issued Books | ❌ | ✅ |
| Update Own Profile & Password | ✅ | ✅ |

---

## 🏗️ System Architecture

OLMS একটি **Client-Server (3-Tier)** আর্কিটেকচার অনুসরণ করে:

1. **Presentation Layer (Frontend):** React 18, Vite, Tailwind CSS এবং DaisyUI দিয়ে তৈরি SPA, যা REST API-এর মাধ্যমে Backend-এর সাথে যোগাযোগ করে।
2. **Application Layer (Backend):** Node.js এবং Express.js সার্ভার, যা Authentication (JWT), Business Logic, Input Validation এবং Database Transaction পরিচালনা করে।
3. **Data Layer (Database):** MySQL রিলেশনাল ডেটাবেস, যেখানে বই, লেখক, ক্যাটাগরি, শিক্ষার্থী এবং ইস্যু/রিটার্ন রেকর্ড সংরক্ষিত থাকে।

```text
[ Student / Admin Browser ]
            │
            ▼ (HTTP / REST API + JWT)
[ React Frontend (Vite) ]
            │
            ▼
[ Node.js + Express.js API Server ]
            │
            ▼ (mysql2/promise + Transactions)
[ MySQL Database (XAMPP) ]
```

---

## 🗄️ Database Design

সিস্টেমে ব্যবহৃত মূল টেবিলগুলোর একটি সাধারণ কাঠামো নিচে দেওয়া হলো *(আপনার আসল SQL স্কিমার নাম অনুযায়ী প্রয়োজনে মিলিয়ে নিন)*:

| Table Name | Purpose | Key Columns |
|---|---|---|
| `admins` | Admin অ্যাকাউন্টের তথ্য | `id`, `username`, `email`, `password_hash` |
| `students` | শিক্ষার্থীদের তথ্য ও স্ট্যাটাস | `id`, `student_id` (Unique), `name`, `email`, `mobile`, `password_hash`, `status` |
| `categories` | বইয়ের ক্যাটাগরি | `id`, `name`, `status` |
| `authors` | লেখকদের তথ্য | `id`, `name` |
| `books` | লাইব্রেরির বইয়ের তালিকা | `id`, `title`, `category_id`, `author_id`, `isbn`, `price`, `is_issued` |
| `issued_books` | বই ইস্যু ও রিটার্নের রেকর্ড | `id`, `book_id`, `student_id`, `issue_date`, `return_date`, `return_status`, `fine` |

---

## 📁 Project Structure

```text
olms/
├── client/                  # React + Vite Frontend
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Admin & Student Portal pages
│   │   ├── context/         # Auth & global state context
│   │   ├── services/        # API request handlers
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env
│   └── package.json
├── server/                  # Node.js + Express Backend
│   ├── config/              # MySQL connection pool
│   ├── controllers/         # Business logic controllers
│   ├── middleware/          # JWT auth & role verification
│   ├── routes/              # REST API routes
│   ├── server.js
│   ├── .env
│   └── package.json
├── database/                # SQL schema & seed files
│   └── olms.sql
└── README.md
```

---

## 💻 System Requirements

- **Node.js:** v18 বা তার পরবর্তী ভার্সন
- **npm:** v9 বা তার পরবর্তী ভার্সন
- **XAMPP:** Apache ও MySQL সাপোর্টসহ
- **Modern Web Browser:** Google Chrome, Firefox বা Microsoft Edge
- **Code Editor:** Visual Studio Code (প্রস্তাবিত)

---

## ⚙️ Installation & Setup

### Step 1: Repository ক্লোন করুন

```bash
git clone <your-repository-url>
cd olms
```

### Step 2: Database সেটআপ করুন

1. **XAMPP Control Panel** ওপেন করে **Apache** এবং **MySQL** চালু করুন।
2. ব্রাউজারে `http://localhost/phpmyadmin` ওপেন করুন।
3. `olms_db` নামে একটি নতুন Database তৈরি করুন।
4. `database/olms.sql` ফাইলটি ইমপোর্ট করুন।

### Step 3: Backend সেটআপ ও চালু করুন

```bash
cd server
npm install
```

`.env` ফাইল কনফিগার করার পর সার্ভার চালু করুন:

```bash
npm run dev
# অথবা
node server.js
```

### Step 4: Frontend সেটআপ ও চালু করুন

নতুন একটি টার্মিনালে:

```bash
cd client
npm install
npm run dev
```

ব্রাউজারে Vite-এর দেখানো URL (সাধারণত `http://localhost:5173`) ওপেন করুন।

---

## 🔐 Environment Configuration

### Backend (`server/.env`)

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=olms_db
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=1d
```

### Frontend (`client/.env`)

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

> ⚠️ **সতর্কতা:** `.env` ফাইল কখনো GitHub বা পাবলিক রিপোজিটরিতে আপলোড করবেন না। `.gitignore`-এ `.env` যুক্ত রাখুন।

---

## 🔑 Demo Login Credentials

নিচে ডেমো লগইনের জন্য প্লেসহোল্ডার দেওয়া হলো — আপনার ডেটাবেসে সেট করা আসল তথ্য দিয়ে এটি আপডেট করুন:

| Role | Login Identifier | Password |
|---|---|---|
| **Admin** | `admin@example.com` *(আপনার আসল অ্যাডমিন ইউজার/ইমেইল দিন)* | `<admin-password>` |
| **Student** | `SID001` বা `student@example.com` | `<student-password>` |

---

## 📖 How to Use

### Admin Workflow

1. Admin Login Panel থেকে লগইন করুন।
2. **Categories** ও **Authors** যোগ করুন।
3. **Manage Books** থেকে নতুন বই যুক্ত করুন।
4. **Issue Book** সেকশনে Student ID দিয়ে শিক্ষার্থীর স্ট্যাটাস যাচাই করে বই ইস্যু করুন।
5. বই ফেরত এলে **Manage Issued Books** থেকে Return Date ও প্রয়োজনে Fine Amount দিয়ে রিটার্ন সম্পন্ন করুন।

### Student Workflow

1. নতুন হলে **Student Registration** ফর্ম পূরণ করে স্বয়ংক্রিয়ভাবে জেনারেট হওয়া `SID` সংগ্রহ করুন।
2. Student ID অথবা Email ও Password দিয়ে লগইন করুন।
3. **Listed Books** থেকে সার্চ ও পেজিনেশন ব্যবহার করে বইয়ের Availability দেখুন।
4. **My Issued Books** থেকে নিজের ইস্যু করা বই, রিটার্ন স্ট্যাটাস ও জরিমানার হিসাব দেখুন।
5. **Account Settings** থেকে প্রোফাইল তথ্য বা পাসওয়ার্ড পরিবর্তন করুন।

---

## 🔒 Security & Data Protection

- **Password Hashing:** `bcryptjs` ব্যবহার করে পাসওয়ার্ড হ্যাশ করে সংরক্ষণ করা হয়।
- **JWT Authentication:** সুরক্ষিত সেশনের জন্য JSON Web Token ব্যবহার করা হয়।
- **Role-Based Access Control (RBAC):** Admin ও Student রুটগুলো মিডলওয়্যারের মাধ্যমে আলাদাভাবে সুরক্ষিত।
- **SQL Injection Prevention:** `mysql2/promise`-এর প্যারামিটারাইজড কুয়েরি ব্যবহার করা হয়।
- **Atomic Transactions:** Student ID জেনারেশন ও বই ইস্যু/রিটার্নের মতো গুরুত্বপূর্ণ অপারেশনে Database Transaction ব্যবহার করা হয়।

---

## 🛠️ Troubleshooting

| Problem | Possible Solution |
|---|---|
| MySQL কানেকশন ব্যর্থ (`ECONNREFUSED`) | XAMPP থেকে MySQL সার্ভিসটি চালু আছে কি না যাচাই করুন এবং `.env`-এর `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` মিলিয়ে নিন। |
| পোর্ট আগে থেকেই ব্যবহৃত (`EADDRINUSE`) | `server/.env`-এ `PORT` পরিবর্তন করুন অথবা ওই পোর্টে চলা অন্য প্রসেস বন্ধ করুন। |
| Frontend থেকে API কল ব্যর্থ (CORS Error) | Backend-এ `cors` মিডলওয়্যার সক্রিয় আছে কি না এবং `VITE_API_BASE_URL` সঠিক আছে কি না দেখুন। |
| `401 Unauthorized` এরর | লগআউট করে পুনরায় লগইন করুন এবং Backend ও Frontend-এ `JWT_SECRET` ও টোকেন হেডার সঠিক আছে কি না যাচাই করুন। |

---

## 🚀 Future Improvements

- বইয়ের কভার ইমেজ আপলোড ও প্রিভিউ সুবিধা।
- বই রিটার্নের সময়সীমা পার হলে স্বয়ংক্রিয় জরিমানা (Auto Fine) হিসাব এবং ইমেইল রিমাইন্ডার।
- শিক্ষার্থীদের জন্য অনলাইন বুক রিজার্ভেশন / বুক রিকোয়েস্ট সিস্টেম।
- Admin Dashboard-এ মাসিক ইস্যু/রিটার্ন রিপোর্ট চার্ট এবং CSV/PDF এক্সপোর্ট।
- Dark Mode / Light Mode থিম টগল।

---

## 📄 License & Credits

এই প্রজেক্টটি শিক্ষামূলক এবং পোর্টফোলিও ব্যবহারের জন্য তৈরি করা হয়েছে। প্রয়োজনে এখানে আপনার পছন্দের লাইসেন্স (যেমন: **MIT License**) এবং ডেভেলপার/টিমের নাম যুক্ত করতে পারেন।

- **Developed By:** *<আপনার নাম / টিমের নাম>*
- **Contact:** *<আপনার ইমেইল বা GitHub লিংক>*
"# online-library-management-system" 
