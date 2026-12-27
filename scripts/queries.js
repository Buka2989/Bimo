db = db.getSiblingDB("bimo");

// Q1
printjson(db.users.findOne(
  { _id: "U001" },
  { _id: 0, preferences: 1, recentlyWatched: 1 }
));

// Q2
printjson(db.subscriptions.findOne({
  userId: "U001",
  startsAt: { $lte: ISODate("2026-12-21T12:00:00Z") },
  endsAt:   { $gt:  ISODate("2026-12-21T12:00:00Z") }
}, { _id: 0, plan: 1, endsAt: 1 }));

// Q3
printjson(db.titles.findOne(
  { _id: "M001" },
  { _id: 0, name: 1, year: 1, durationSec: 1,
    genres: 1, ratingSum: 1, ratingCount: 1 }
));
