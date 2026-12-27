(() => {
  const bimo = db.getSiblingDB("bimo");
  const json = require("fs").readFileSync(__dirname + "/../data/demo.json", "utf8");
  const data = EJSON.parse(json, { relaxed: false });
  const counts = { users: 50, titles: 50, subscriptions: 50, watch_history: 200, ratings: 100 };

  if (bimo.getCollectionNames().length > 0) {
    throw new Error("Use an empty bimo database. No data was changed.");
  }

  for (const [name, count] of Object.entries(counts)) {
    const docs = data[name];
    if (!Array.isArray(docs) || docs.length !== count) {
      throw new Error("Expected " + count + " documents in " + name);
    }
    const ids = new Set(docs.map(doc => doc._id));
    if (ids.has(undefined) || ids.has(null) || ids.size !== count) {
      throw new Error("Missing or duplicate _id in " + name);
    }
  }

  for (const name of Object.keys(counts)) {
    bimo.createCollection(name);
    bimo.getCollection(name).insertMany(data[name]);
    print(name + ": " + data[name].length);
  }
  print("Loaded 450 documents into bimo.");
})();
