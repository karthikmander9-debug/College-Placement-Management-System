# Smart College Placement Management System - Database Design

This document outlines the database architecture, schema, Entity-Relationship (ER) diagram, and Normalization proofs required for the DBMS project submission.

## 1. Entity-Relationship (ER) Diagram

```mermaid
erDiagram
    USERS ||--o| STUDENTS : "is a"
    USERS ||--o| RECRUITERS : "is a"
    USERS {
        int user_id PK
        string email UK
        string password_hash
        enum role "ADMIN, STUDENT, RECRUITER"
        datetime created_at
    }

    STUDENTS {
        int student_id PK, FK "References USERS(user_id)"
        string full_name
        string usn UK "University Seat Number"
        string department
        float cgpa
        string phone
        text skills
        string resume_url
    }

    RECRUITERS {
        int recruiter_id PK, FK "References USERS(user_id)"
        string company_name
        string contact_person
        string phone
        string website
    }

    JOBS {
        int job_id PK
        int recruiter_id FK
        string title
        text description
        float min_cgpa
        string required_skills
        decimal salary_package
        date application_deadline
        datetime created_at
    }

    APPLICATIONS {
        int application_id PK
        int job_id FK
        int student_id FK
        enum status "APPLIED, SHORTLISTED, INTERVIEW, REJECTED, HIRED"
        datetime applied_at
    }

    INTERVIEWS {
        int interview_id PK
        int application_id FK
        datetime scheduled_time
        string round_type "e.g., Technical, HR, Aptitude"
        string meeting_link
        text feedback
    }

    PLACEMENT_RECORDS {
        int record_id PK
        int student_id FK
        int job_id FK
        decimal final_package
        date offer_date
    }

    RECRUITERS ||--o{ JOBS : "posts"
    JOBS ||--o{ APPLICATIONS : "receives"
    STUDENTS ||--o{ APPLICATIONS : "submits"
    APPLICATIONS ||--o{ INTERVIEWS : "has"
    STUDENTS ||--o| PLACEMENT_RECORDS : "achieves"
    JOBS ||--o{ PLACEMENT_RECORDS : "results in"
```

## 2. Relational Schema & Normalization Proofs

### Schema Definition

1.  **Users**(<u>user_id</u>, email, password_hash, role, created_at)
2.  **Students**(<u>student_id</u>, full_name, usn, department, cgpa, phone, skills, resume_url)
    *   *Foreign Key: student_id references Users(user_id)*
3.  **Recruiters**(<u>recruiter_id</u>, company_name, contact_person, phone, website)
    *   *Foreign Key: recruiter_id references Users(user_id)*
4.  **Jobs**(<u>job_id</u>, recruiter_id, title, description, min_cgpa, required_skills, salary_package, application_deadline, created_at)
    *   *Foreign Key: recruiter_id references Recruiters(recruiter_id)*
5.  **Applications**(<u>application_id</u>, job_id, student_id, status, applied_at)
    *   *Foreign Key: job_id references Jobs(job_id)*
    *   *Foreign Key: student_id references Students(student_id)*
6.  **Interviews**(<u>interview_id</u>, application_id, scheduled_time, round_type, meeting_link, feedback)
    *   *Foreign Key: application_id references Applications(application_id)*
7.  **Placement_Records**(<u>record_id</u>, student_id, job_id, final_package, offer_date)
    *   *Foreign Key: student_id references Students(student_id)*
    *   *Foreign Key: job_id references Jobs(job_id)*

### Normalization Proofs

**1. First Normal Form (1NF)**
*   **Requirement**: All attributes must be atomic (indivisible) and each record must be unique.
*   **Proof**: The schema uses atomic data types (INT, VARCHAR, DECIMAL, DATETIME). Attributes like `skills` are stored as comma-separated values (or JSON) for simplicity in the application logic, but from a strict relational standpoint, they are treated as a single text block here. Each table has a designated Primary Key (e.g., `user_id`, `job_id`), ensuring record uniqueness.
*   *Conclusion: The schema is in 1NF.*

**2. Second Normal Form (2NF)**
*   **Requirement**: Must be in 1NF and all non-key attributes must be fully functionally dependent on the entire primary key (no partial dependencies).
*   **Proof**: All tables use a single-attribute primary key (`user_id`, `job_id`, `application_id`, etc.). Therefore, partial dependency is logically impossible because there are no composite primary keys. For instance, in the `Jobs` table, `title` and `salary_package` depend fully on the `job_id`.
*   *Conclusion: The schema is in 2NF.*

**3. Third Normal Form (3NF)**
*   **Requirement**: Must be in 2NF and have no transitive dependencies (non-prime attributes must not depend on other non-prime attributes).
*   **Proof**:
    *   In `Users`, `email`, `role`, etc., depend only on `user_id`.
    *   In `Students`, properties like `cgpa` and `department` depend on the student identity (`student_id`), which is linked to `user_id`. `usn` is a candidate key.
    *   In `Jobs`, `title`, `description`, etc., depend only on `job_id`. The `recruiter_id` is a foreign key, and recruiter details (like `company_name`) are kept in the `Recruiters` table to avoid transitive dependency (i.e., `Jobs.job_id` -> `Jobs.recruiter_id` -> `company_name`).
    *   In `Applications`, `status` depends only on the `application_id`.
*   *Conclusion: The schema is in 3NF.*
