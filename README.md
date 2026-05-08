# Student Enrollment Form using JsonPowerDB (JPDB)

A responsive and submission-ready **Student Enrollment Form** built using **HTML, CSS, Bootstrap 5, JavaScript, jQuery**, and **JsonPowerDB (JPDB)**.

The project stores and manages student data in the **`STUDENT-TABLE`** relation of the **`SCHOOL-DB`** database using JPDB APIs.

This project follows the official **JsonPowerDB course workflow pattern**:
- Primary-key-first workflow
- Dynamic Save/Update logic
- JPDB CRUD operations
- Responsive UI design

---

# Table of Contents

1. Description
2. Tech Stack
3. Database Details
4. Features
5. Benefits of using JsonPowerDB
6. Project Structure
7. Setup Instructions
8. How to Use
9. Functional Workflow
10. Release History
11. Future Scope
12. Notes
13. Author

---

# Description

The Student Enrollment Form is a micro project designed to perform CRUD operations using JsonPowerDB APIs.

The application allows users to:
- Save new student records
- Search existing student records
- Update old student records
- Validate user inputs
- Manage student data efficiently

The project is lightweight, beginner-friendly, and ideal for academic submissions and micro project demonstrations.

---

# Tech Stack

- HTML5
- CSS3
- Bootstrap 5
- JavaScript (ES6)
- jQuery
- JsonPowerDB (JPDB)

---

# Database Details

- **Database Name:** `SCHOOL-DB`
- **Relation Name:** `STUDENT-TABLE`
- **Primary Key:** `Roll-No`

---

# Features

- Primary-key-first workflow (JPDB course pattern)
- Auto Roll-No validation using `GET_BY_KEY`
- Save new student record using `PUT`
- Update existing student record using `UPDATE`
- Search student by Roll-No
- Auto-fill form for existing records
- Dynamic Save/Update workflow
- Required field validation
- Numeric Roll-No validation
- Professional responsive UI
- Reset functionality
- Beginner-friendly clean code

---

# Benefits of using JsonPowerDB

JsonPowerDB is a lightweight and high-performance real-time database designed for fast web application development.

## Advantages of JPDB

- Simple API-based database
- Fast response time
- Schema-free JSON database
- Easy frontend integration
- Reduces backend complexity
- Real-time CRUD operations
- Lightweight and efficient
- Minimal development setup
- Ideal for academic projects and rapid development

---

# Project Structure

```text
.
├── index.html
├── style.css
├── script.js
└── README.md# JsonPowerDB
