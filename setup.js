// ================================================================
// Zen Class MongoDB Setup Script
// Run this in mongosh: load("setup.js")
// It will create the `zen_class` database, drop old collections,
// and insert fresh seed data into all 7 collections.
// ================================================================

use("zen_class");

// Drop old data so the script is idempotent
db.users.drop();
db.codekata.drop();
db.attendance.drop();
db.topics.drop();
db.tasks.drop();
db.company_drives.drop();
db.mentors.drop();

// ------------------------------ USERS ------------------------------
db.users.insertMany([
  { user_id: 1, name: "Aarav Sharma", email: "aarav@zen.com", batch: "B40WD1", mentor_id: 101, created_at: new Date("2020-09-01") },
  { user_id: 2, name: "Priya Patel", email: "priya@zen.com", batch: "B40WD1", mentor_id: 101, created_at: new Date("2020-09-01") },
  { user_id: 3, name: "Rohan Verma", email: "rohan@zen.com", batch: "B40WD1", mentor_id: 102, created_at: new Date("2020-09-01") },
  { user_id: 4, name: "Sneha Iyer", email: "sneha@zen.com", batch: "B40WD2", mentor_id: 102, created_at: new Date("2020-09-01") },
  { user_id: 5, name: "Vikram Rao", email: "vikram@zen.com", batch: "B40WD2", mentor_id: 103, created_at: new Date("2020-09-01") },
  { user_id: 6, name: "Ananya Nair", email: "ananya@zen.com", batch: "B40WD2", mentor_id: 103, created_at: new Date("2020-09-01") },
  { user_id: 7, name: "Karthik Menon", email: "karthik@zen.com", batch: "B40WD1", mentor_id: 104, created_at: new Date("2020-09-01") },
  { user_id: 8, name: "Divya Krishnan", email: "divya@zen.com", batch: "B40WD1", mentor_id: 104, created_at: new Date("2020-09-01") }
]);

// ------------------------------ CODEKATA ------------------------------
db.codekata.insertMany([
  { user_id: 1, problems_solved: 120, last_solved_at: new Date("2020-10-28") },
  { user_id: 2, problems_solved: 85,  last_solved_at: new Date("2020-10-25") },
  { user_id: 3, problems_solved: 200, last_solved_at: new Date("2020-10-30") },
  { user_id: 4, problems_solved: 45,  last_solved_at: new Date("2020-10-20") },
  { user_id: 5, problems_solved: 150, last_solved_at: new Date("2020-10-29") },
  { user_id: 6, problems_solved: 60,  last_solved_at: new Date("2020-10-22") },
  { user_id: 7, problems_solved: 175, last_solved_at: new Date("2020-10-31") },
  { user_id: 8, problems_solved: 95,  last_solved_at: new Date("2020-10-27") }
]);

// ------------------------------ ATTENDANCE ------------------------------
db.attendance.insertMany([
  { user_id: 1, date: new Date("2020-10-15"), status: "present" },
  { user_id: 1, date: new Date("2020-10-16"), status: "absent"  },
  { user_id: 1, date: new Date("2020-10-20"), status: "present" },
  { user_id: 2, date: new Date("2020-10-15"), status: "absent"  },
  { user_id: 2, date: new Date("2020-10-16"), status: "absent"  },
  { user_id: 2, date: new Date("2020-10-20"), status: "present" },
  { user_id: 3, date: new Date("2020-10-15"), status: "present" },
  { user_id: 3, date: new Date("2020-10-18"), status: "present" },
  { user_id: 3, date: new Date("2020-10-25"), status: "absent"  },
  { user_id: 4, date: new Date("2020-10-16"), status: "absent"  },
  { user_id: 4, date: new Date("2020-10-22"), status: "absent"  },
  { user_id: 5, date: new Date("2020-10-15"), status: "present" },
  { user_id: 5, date: new Date("2020-10-20"), status: "absent"  },
  { user_id: 6, date: new Date("2020-10-17"), status: "absent"  },
  { user_id: 7, date: new Date("2020-10-19"), status: "present" },
  { user_id: 8, date: new Date("2020-10-21"), status: "absent"  }
]);

// ------------------------------ TOPICS ------------------------------
db.topics.insertMany([
  { topic_id: 1, topic_name: "HTML & CSS Basics",     taught_on: new Date("2020-09-20") },
  { topic_id: 2, topic_name: "JavaScript Fundamentals", taught_on: new Date("2020-10-05") },
  { topic_id: 3, topic_name: "DOM Manipulation",      taught_on: new Date("2020-10-10") },
  { topic_id: 4, topic_name: "React Basics",          taught_on: new Date("2020-10-18") },
  { topic_id: 5, topic_name: "React Hooks",           taught_on: new Date("2020-10-25") },
  { topic_id: 6, topic_name: "Node.js Introduction",  taught_on: new Date("2020-11-02") },
  { topic_id: 7, topic_name: "MongoDB",               taught_on: new Date("2020-11-10") }
]);

// ------------------------------ TASKS ------------------------------
db.tasks.insertMany([
  {
    task_id: 1, task_name: "Build Portfolio Page", topic_id: 1,
    assigned_on: new Date("2020-09-22"), due_date: new Date("2020-09-29"),
    submissions: [
      { user_id: 1, submitted: true,  submitted_on: new Date("2020-09-28") },
      { user_id: 2, submitted: true,  submitted_on: new Date("2020-09-29") }
    ]
  },
  {
    task_id: 2, task_name: "JS Array Exercises", topic_id: 2,
    assigned_on: new Date("2020-10-06"), due_date: new Date("2020-10-13"),
    submissions: [
      { user_id: 1, submitted: true,  submitted_on: new Date("2020-10-12") },
      { user_id: 3, submitted: true,  submitted_on: new Date("2020-10-13") },
      { user_id: 5, submitted: false, submitted_on: null }
    ]
  },
  {
    task_id: 3, task_name: "DOM Todo App", topic_id: 3,
    assigned_on: new Date("2020-10-11"), due_date: new Date("2020-10-18"),
    submissions: [
      { user_id: 1, submitted: true,  submitted_on: new Date("2020-10-17") },
      { user_id: 2, submitted: false, submitted_on: null },
      { user_id: 4, submitted: false, submitted_on: null }
    ]
  },
  {
    task_id: 4, task_name: "React Counter App", topic_id: 4,
    assigned_on: new Date("2020-10-19"), due_date: new Date("2020-10-26"),
    submissions: [
      { user_id: 3, submitted: true,  submitted_on: new Date("2020-10-25") },
      { user_id: 5, submitted: false, submitted_on: null },
      { user_id: 6, submitted: false, submitted_on: null }
    ]
  },
  {
    task_id: 5, task_name: "React Hooks Practice", topic_id: 5,
    assigned_on: new Date("2020-10-26"), due_date: new Date("2020-10-30"),
    submissions: [
      { user_id: 1, submitted: true,  submitted_on: new Date("2020-10-29") },
      { user_id: 2, submitted: false, submitted_on: null },
      { user_id: 4, submitted: false, submitted_on: null }
    ]
  },
  {
    task_id: 6, task_name: "Node Server Setup", topic_id: 6,
    assigned_on: new Date("2020-11-03"), due_date: new Date("2020-11-10"),
    submissions: []
  }
]);

// ------------------------------ COMPANY_DRIVES ------------------------------
db.company_drives.insertMany([
  { drive_id: 1, company_name: "Infosys",    drive_date: new Date("2020-10-10"), students_appeared: [1, 2, 3] },
  { drive_id: 2, company_name: "TCS",        drive_date: new Date("2020-10-16"), students_appeared: [1, 3, 5, 7] },
  { drive_id: 3, company_name: "Wipro",      drive_date: new Date("2020-10-20"), students_appeared: [2, 4, 6] },
  { drive_id: 4, company_name: "Accenture",  drive_date: new Date("2020-10-25"), students_appeared: [3, 5, 7, 8] },
  { drive_id: 5, company_name: "Cognizant",  drive_date: new Date("2020-10-30"), students_appeared: [1, 4, 6, 8] },
  { drive_id: 6, company_name: "Zoho",       drive_date: new Date("2020-11-05"), students_appeared: [3, 7] },
  { drive_id: 7, company_name: "Freshworks", drive_date: new Date("2020-09-28"), students_appeared: [1, 2] }
]);

// ------------------------------ MENTORS ------------------------------
db.mentors.insertMany([
  {
    mentor_id: 101, mentor_name: "Ramesh Kumar", email: "ramesh@zen.com",
    mentees: [1, 2, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22]
  },
  {
    mentor_id: 102, mentor_name: "Suresh Babu", email: "suresh@zen.com",
    mentees: [3, 4, 23, 24, 25, 26, 27, 28, 29, 30]
  },
  {
    mentor_id: 103, mentor_name: "Geetha Raman", email: "geetha@zen.com",
    mentees: [5, 6, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45]
  },
  {
    mentor_id: 104, mentor_name: "Lakshmi Narayan", email: "lakshmi@zen.com",
    mentees: [7, 8, 46, 47, 48, 49, 50]
  },
  {
    mentor_id: 105, mentor_name: "Anand Prakash", email: "anand@zen.com",
    mentees: [51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70]
  }
]);

print("\n✅ Database 'zen_class' setup complete!");
print("Collections created:");
print("  - users:          " + db.users.countDocuments());
print("  - codekata:       " + db.codekata.countDocuments());
print("  - attendance:     " + db.attendance.countDocuments());
print("  - topics:         " + db.topics.countDocuments());
print("  - tasks:          " + db.tasks.countDocuments());
print("  - company_drives: " + db.company_drives.countDocuments());
print("  - mentors:        " + db.mentors.countDocuments());
