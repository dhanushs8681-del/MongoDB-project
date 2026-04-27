# Zen Class Program — MongoDB Task

A MongoDB database design for a Zen class program with 7 collections and 6 queries answering specific business questions.

## Collections

1. **users** — students enrolled in the program
2. **codekata** — coding problems solved by users
3. **attendance** — daily attendance records
4. **topics** — topics taught in class
5. **tasks** — tasks assigned to students
6. **company_drives** — placement drives from companies
7. **mentors** — mentors and their mentees

## Project Structure

```
zen-class-mongodb/
├── README.md                  # This file
├── schema.md                  # Schema design documentation
├── seed/                      # Sample data for each collection
│   ├── users.json
│   ├── codekata.json
│   ├── attendance.json
│   ├── topics.json
│   ├── tasks.json
│   ├── company_drives.json
│   └── mentors.json
├── queries/                   # All 6 queries
│   ├── 01-october-topics-tasks.js
│   ├── 02-drives-oct-15-31.js
│   ├── 03-drives-and-students.js
│   ├── 04-codekata-problems-solved.js
│   ├── 05-mentors-more-than-15-mentees.js
│   └── 06-absent-and-task-not-submitted.js
└── setup.js                   # One-click setup script to load all data
```

## How to Run

### Option 1: MongoDB Shell (mongosh)

```bash
# Start mongosh and connect to your DB
mongosh

# Inside mongosh
use zen_class

# Load the setup script to create collections and insert seed data
load("setup.js")

# Then run any query file
load("queries/01-october-topics-tasks.js")
```

### Option 2: MongoDB Compass

1. Open Compass, connect to `mongodb://localhost:27017`
2. Create a database named `zen_class`
3. Create each collection and paste the corresponding JSON from `seed/`
4. Open the shell tab in Compass and paste queries from `queries/`

### Option 3: Node.js with MongoDB Driver

```bash
npm init -y
npm install mongodb
node setup.js
```

## The 6 Questions

1. Find all the topics and tasks which are taught in the month of October
2. Find all the company drives which appeared between 15-Oct-2020 and 31-Oct-2020
3. Find all the company drives and students who appeared for placement
4. Find the number of problems solved by the user in codekata
5. Find all the mentors who have a mentees count of more than 15
6. Find the number of users who are absent AND task is not submitted between 15-Oct-2020 and 31-Oct-2020
