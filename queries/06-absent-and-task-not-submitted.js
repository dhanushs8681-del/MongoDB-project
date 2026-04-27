// ================================================================
// Q6. Find the number of users who are absent AND task is not
//     submitted between 15-Oct-2020 and 31-Oct-2020
// ================================================================
//
// Approach:
//   Step 1: get user_ids with at least one "absent" record in range
//   Step 2: get user_ids who did NOT submit a task whose assigned_on
//           falls in the same range (submitted: false)
//   Step 3: intersect the two sets -> count
//
// Implemented as a single aggregation pipeline.
// ================================================================

use("zen_class");

const startDate = new Date("2020-10-15T00:00:00Z");
const endDate   = new Date("2020-10-31T23:59:59Z");

// --- Step 1: users absent in the window ---
const absentUserIds = db.attendance.distinct("user_id", {
  status: "absent",
  date:   { $gte: startDate, $lte: endDate }
});
print("\nAbsent user_ids in window: " + JSON.stringify(absentUserIds));

// --- Step 2: users who did NOT submit a task assigned in the window ---
const notSubmittedUserIds = db.tasks.aggregate([
  { $match: { assigned_on: { $gte: startDate, $lte: endDate } } },
  { $unwind: "$submissions" },
  { $match: { "submissions.submitted": false } },
  { $group: { _id: "$submissions.user_id" } }
]).map(d => d._id);
print("Not-submitted user_ids in window: " + JSON.stringify(notSubmittedUserIds));

// --- Step 3: intersection ---
const intersection = absentUserIds.filter(id => notSubmittedUserIds.includes(id));
print("\nUsers who are BOTH absent AND did not submit a task: " + JSON.stringify(intersection));
print("Count: " + intersection.length);

// Optional: fetch the full user documents
print("\n=== Full user details ===");
db.users.find({ user_id: { $in: intersection } }).forEach(doc => printjson(doc));
