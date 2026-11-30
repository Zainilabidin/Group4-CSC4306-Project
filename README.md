# Group4-CSC4306-Project
Group 4 - Hostel Maintenance Complaints Desk - CSC4306 - Northwest University Kano
# HostelFix - Hostel Complaint Management System

**Course**: CSC 4306 - Group 4
**Live Demo**: https://group4-csc4306-project.onrender.com
**GitHub**: https://github.com/Zainilabidin/Group4-CSC4306-Project

## Problem
Students report hostel issues verbally or on paper. Complaints get lost, no tracking, no follow-up.

## Solution
HostelFix is a web app where students submit complaints, track status, and admins manage and resolve them. Complaints pending for more than 2 days are flagged for reminder.

## Features
- Submit Complaint Form (Name, Hostel, Room, Title, Description)
- Student Dashboard - View all complaints and status
- Admin Panel - View all complaints, Update status (Pending / In Progress / Resolved)
- Reminder System - Flags complaints pending > 2 days
- Search and Filter by status

## How To Use
**Student:**
1. Open Live Link
2. Fill form and Submit
3. Open /dashboard.html to track status

**Admin:**
1. Open /admin.html
2. View all complaints
3. Change status using dropdown

## Technologies
Node.js, Express, SQLite, HTML, CSS, JavaScript, GitHub, Render

## Project Structure
- server.js - Backend API and database
- package.json - Dependencies
- public/index.html - Submit complaint form
- public/dashboard.html - Student dashboard
- public/admin.html - Admin panel
- public/style.css - Styling

## API Endpoints
- POST /api/complaints - Create complaint
- GET /api/complaints - Get all complaints
- PUT /api/complaints/:id - Update status
- GET /api/reminders - Get complaints pending > 2 days

## Group 4 Members & Roles

| Member | Role |
| --- | --- |
| MUHAMMADZAINILABIDINA SAMMANI- UG22CSC1052 | Project Lead / Backend Developer,Frontend Developer - Complaint Form |
| MARYAM MUHAMMAD YUSUF- UG22CSC1090 | Documentation & Presentation/Assist  Group-Leader with Frontend Error Detection|
| NASIR ABDULLAHI- UG20CSC1083 | Frontend Developer - Dashboard |
| AISHA ABUBAKAR DANGI- UG20CSC1025 | Frontend Developer - Admin Panel |
| MUHAMMAD SANI SALISU- UG22CSC1033 | Database & API Integration |
| SADIK MUDASSIR ADAM- UG22CSC1071 | Testing & Deployment on Render |

## Contribution
All 6 members contributed to design, development, testing and documentation of HostelFix.
## Run Locally
