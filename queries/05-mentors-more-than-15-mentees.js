// ================================================================
// Q5. Find all the mentors who have a mentees count more than 15
// ================================================================
//
// Approach: use $size on the mentees array and filter with $gt: 15.
// Equivalent with aggregation if you want to output the count too.
// ================================================================

use("zen_class");

print("\n=== Mentors with more than 15 mentees (simple find) ===");
db.mentors
  .find({ $expr: { $gt: [{ $size: "$mentees" }, 15] } })
  .forEach(doc => printjson(doc));

print("\n=== Same result via aggregation with mentee_count field ===");
db.mentors.aggregate([
  {
    $project: {
      _id: 0,
      mentor_id: 1,
      mentor_name: 1,
      email: 1,
      mentee_count: { $size: "$mentees" }
    }
  },
  { $match: { mentee_count: { $gt: 15 } } },
  { $sort: { mentee_count: -1 } }
]).forEach(doc => printjson(doc));
