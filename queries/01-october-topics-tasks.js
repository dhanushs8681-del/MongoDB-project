// ================================================================
// Q1. Find all the topics and tasks which are taught in the month
//     of October (2020)
// ================================================================
//
// Approach: use $gte and $lt on the date field to match Oct 2020.
//   - topics: filter by taught_on
//   - tasks:  filter by assigned_on
// ================================================================

use("zen_class");

print("\n=== Topics taught in October 2020 ===");
db.topics
  .find({
    taught_on: {
      $gte: new Date("2020-10-01T00:00:00Z"),
      $lt:  new Date("2020-11-01T00:00:00Z")
    }
  })
  .forEach(doc => printjson(doc));

print("\n=== Tasks assigned in October 2020 ===");
db.tasks
  .find({
    assigned_on: {
      $gte: new Date("2020-10-01T00:00:00Z"),
      $lt:  new Date("2020-11-01T00:00:00Z")
    }
  })
  .forEach(doc => printjson(doc));
