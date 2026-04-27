// ================================================================
// Q2. Find all the company drives which appeared between
//     15-Oct-2020 and 31-Oct-2020
// ================================================================
//
// Approach: filter company_drives where drive_date falls in the
// inclusive range [2020-10-15, 2020-10-31].
// ================================================================

use("zen_class");

print("\n=== Company drives between 15-Oct-2020 and 31-Oct-2020 ===");
db.company_drives
  .find({
    drive_date: {
      $gte: new Date("2020-10-15T00:00:00Z"),
      $lte: new Date("2020-10-31T23:59:59Z")
    }
  })
  .forEach(doc => printjson(doc));
