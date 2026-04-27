// ================================================================
// Q3. Find all the company drives and students who appeared
//     for the placement
// ================================================================
//
// Approach: use an aggregation with $lookup to join company_drives
// with users based on the students_appeared array. This gives each
// drive along with full student details (not just ids).
// ================================================================

use("zen_class");

print("\n=== Company drives with students who appeared ===");
db.company_drives.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "students_appeared",
      foreignField: "user_id",
      as: "students"
    }
  },
  {
    $project: {
      _id: 0,
      drive_id: 1,
      company_name: 1,
      drive_date: 1,
      "students.user_id": 1,
      "students.name": 1,
      "students.email": 1,
      "students.batch": 1
    }
  }
]).forEach(doc => printjson(doc));
