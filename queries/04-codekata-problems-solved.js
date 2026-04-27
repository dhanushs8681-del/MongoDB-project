// ================================================================
// Q4. Find the number of problems solved by the user in codekata
// ================================================================
//
// Two useful variants:
//   (a) Per-user problems solved (with user name via $lookup)
//   (b) Total problems solved by all users combined
// ================================================================

use("zen_class");

print("\n=== (a) Problems solved per user ===");
db.codekata.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "user_id",
      foreignField: "user_id",
      as: "user"
    }
  },
  { $unwind: "$user" },
  {
    $project: {
      _id: 0,
      user_id: 1,
      name: "$user.name",
      problems_solved: 1
    }
  },
  { $sort: { problems_solved: -1 } }
]).forEach(doc => printjson(doc));

print("\n=== (b) Total problems solved by all users ===");
db.codekata.aggregate([
  {
    $group: {
      _id: null,
      total_problems_solved: { $sum: "$problems_solved" }
    }
  },
  { $project: { _id: 0, total_problems_solved: 1 } }
]).forEach(doc => printjson(doc));
