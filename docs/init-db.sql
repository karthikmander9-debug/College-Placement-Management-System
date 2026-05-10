CREATE DATABASE IF NOT EXISTS college_placement;
USE college_placement;

CREATE TABLE IF NOT EXISTS Users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('ADMIN', 'STUDENT', 'RECRUITER') NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS Students (
    student_id INT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    usn VARCHAR(50) UNIQUE NOT NULL,
    department VARCHAR(100) NOT NULL,
    cgpa FLOAT NOT NULL,
    phone VARCHAR(20),
    skills TEXT,
    resume_url VARCHAR(255),
    FOREIGN KEY (student_id) REFERENCES Users(user_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS Recruiters (
    recruiter_id INT PRIMARY KEY,
    company_name VARCHAR(255) NOT NULL,
    contact_person VARCHAR(255),
    phone VARCHAR(20),
    website VARCHAR(255),
    FOREIGN KEY (recruiter_id) REFERENCES Users(user_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS Jobs (
    job_id INT AUTO_INCREMENT PRIMARY KEY,
    recruiter_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    min_cgpa FLOAT DEFAULT 0.0,
    required_skills TEXT,
    salary_package DECIMAL(10, 2),
    application_deadline DATE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (recruiter_id) REFERENCES Recruiters(recruiter_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS Applications (
    application_id INT AUTO_INCREMENT PRIMARY KEY,
    job_id INT NOT NULL,
    student_id INT NOT NULL,
    status ENUM('APPLIED', 'SHORTLISTED', 'INTERVIEW', 'REJECTED', 'HIRED') DEFAULT 'APPLIED',
    applied_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (job_id) REFERENCES Jobs(job_id) ON DELETE CASCADE,
    FOREIGN KEY (student_id) REFERENCES Students(student_id) ON DELETE CASCADE,
    UNIQUE(job_id, student_id) -- A student can only apply to a job once
);

CREATE TABLE IF NOT EXISTS Interviews (
    interview_id INT AUTO_INCREMENT PRIMARY KEY,
    application_id INT NOT NULL,
    scheduled_time DATETIME NOT NULL,
    round_type VARCHAR(100),
    meeting_link VARCHAR(255),
    feedback TEXT,
    FOREIGN KEY (application_id) REFERENCES Applications(application_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS Placement_Records (
    record_id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    job_id INT NOT NULL,
    final_package DECIMAL(10, 2) NOT NULL,
    offer_date DATE,
    FOREIGN KEY (student_id) REFERENCES Students(student_id) ON DELETE CASCADE,
    FOREIGN KEY (job_id) REFERENCES Jobs(job_id) ON DELETE CASCADE
);

-- ==========================================
-- DBMS ADVANCED FEATURES: TRIGGERS & PROCEDURES
-- ==========================================

-- 1. TRIGGER: Automatically Create Placement Record when Application is HIRED
DELIMITER //
CREATE TRIGGER After_Application_Hired
AFTER UPDATE ON Applications
FOR EACH ROW
BEGIN
    DECLARE job_package DECIMAL(10, 2);
    
    IF NEW.status = 'HIRED' AND OLD.status != 'HIRED' THEN
        -- Get the salary package from the job
        SELECT salary_package INTO job_package FROM Jobs WHERE job_id = NEW.job_id;
        
        -- Insert into Placement_Records
        INSERT IGNORE INTO Placement_Records (student_id, job_id, final_package, offer_date)
        VALUES (NEW.student_id, NEW.job_id, job_package, CURRENT_DATE());
    END IF;
END;
//
DELIMITER ;

-- 2. STORED PROCEDURE: Get Placement Statistics for a Specific Department
DELIMITER //
CREATE PROCEDURE GetDepartmentStats(IN dept_name VARCHAR(100))
BEGIN
    SELECT 
        COUNT(s.student_id) AS Total_Students,
        SUM(CASE WHEN pr.record_id IS NOT NULL THEN 1 ELSE 0 END) AS Placed_Students,
        AVG(pr.final_package) AS Average_Package,
        MAX(pr.final_package) AS Highest_Package
    FROM Students s
    LEFT JOIN Placement_Records pr ON s.student_id = pr.student_id
    WHERE s.department = dept_name;
END;
//
DELIMITER ;

-- Insert a default Admin User
INSERT IGNORE INTO Users (email, password_hash, role) VALUES ('admin@college.edu', '$2b$10$wT/tW4Mh9zX7P1.b.Z5.X.O.7b.qKxV9hU5M3P1b.Z5.X.O.7b.qK', 'ADMIN');
