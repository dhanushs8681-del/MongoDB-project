# Schema Design

## 1. users

```js
{
  _id: ObjectId,
  user_id: Number,           // unique user id
  name: String,
  email: String,
  batch: String,             // e.g. "B40WD1"
  mentor_id: Number,         // reference to mentors.mentor_id
  created_at: Date
}
```

## 2. codekata

```js
{
  _id: ObjectId,
  user_id: Number,           // reference to users.user_id
  problems_solved: Number,   // total problems solved
  last_solved_at: Date
}
```

## 3. attendance

```js
{
  _id: ObjectId,
  user_id: Number,           // reference to users.user_id
  date: Date,                // date of class
  status: String             // "present" | "absent"
}
```

## 4. topics

```js
{
  _id: ObjectId,
  topic_id: Number,
  topic_name: String,
  taught_on: Date            // date the topic was taught
}
```

## 5. tasks

```js
{
  _id: ObjectId,
  task_id: Number,
  task_name: String,
  topic_id: Number,          // reference to topics.topic_id
  assigned_on: Date,
  due_date: Date,
  submissions: [             // array of user submissions
    {
      user_id: Number,
      submitted: Boolean,
      submitted_on: Date
    }
  ]
}
```

## 6. company_drives

```js
{
  _id: ObjectId,
  drive_id: Number,
  company_name: String,
  drive_date: Date,
  students_appeared: [Number]  // array of user_ids who appeared
}
```

## 7. mentors

```js
{
  _id: ObjectId,
  mentor_id: Number,
  mentor_name: String,
  email: String,
  mentees: [Number]            // array of user_ids being mentored
}
```

## Relationships

- `users.mentor_id` → `mentors.mentor_id`
- `codekata.user_id` → `users.user_id`
- `attendance.user_id` → `users.user_id`
- `tasks.topic_id` → `topics.topic_id`
- `tasks.submissions[].user_id` → `users.user_id`
- `company_drives.students_appeared[]` → `users.user_id`
- `mentors.mentees[]` → `users.user_id`
