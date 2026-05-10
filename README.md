# Smart College Placement Management System 🎓🚀

A full-stack database management system project built with Next.js 16, Tailwind CSS v4, and MySQL.

## Features
- **Premium Dashboard**: Glassmorphism UI with smooth animations.
- **Role-Based Access**: Specialized portals for Admins, Students, and Recruiters.
- **Real-Time Tracking**: Monitor applications and placement statuses.
- **AI Insights**: Interactive radar charts for skill gap analysis and predictive placement rates.
- **Robust Database**: Fully normalized (3NF) MySQL schema with complex queries (JOINs, GROUP BYs, Triggers).

## Prerequisites
- Node.js (v18+)
- MySQL Server

## Getting Started

### 1. Database Setup
1. Open your MySQL client and run the script located at `docs/init-db.sql` to create the schema and tables.
2. Ensure you have a `.env` file in the root directory with your MySQL credentials:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password_here
   DB_NAME=college_placement
   ```

### 2. Seeding the Database (Optional)
To populate the database with dummy data for testing, run:
```bash
npm run seed
```

### 3. Running the Application
Install dependencies and start the development server:
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## Documentation
*   **Database Design**: See `docs/DATABASE_DESIGN.md` for the ER Diagram, Relational Schema, and Normalization Proofs.

## Tech Stack
*   **Frontend**: Next.js 16 (App Router), React, Tailwind CSS v4, Recharts, Lucide Icons
*   **Backend**: Next.js API Routes (Serverless Functions)
*   **Database**: MySQL (`mysql2` library)
