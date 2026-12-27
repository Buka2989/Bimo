# Bimo

Movie streaming service · Topic 6 · Assignment 3 · Advanced Databases (NoSQL)

Astana IT University · SE-2519 · Bauyrzhan Muratkhanov and Baktiyar Kaiyrzhan

[Report](docs/a3/A3_Muratkhanov_Bauyrzhan_SE-2519.pdf) · [ERD](docs/a3/ERD.png) · [CRD](docs/a3/CRD.png) · [Sample documents](data/samples/)

Bimo stores movie metadata, paid subscriptions, viewing sessions and ratings. The home screen reads up to five unfinished sessions directly from the viewer's profile. The complete history stays in `watch_history`.

## Run in MongoDB Compass

Connect to your development server and click the `>_` button to open the embedded shell. Run these commands separately.

```javascript
use bimo
show collections
```

The embedded shell may reject `load()` with `COMMON-90002`. The file-based seed below is for the standalone MongoDB Shell. If the dataset is already present, skip the import and paste the contents of [queries.js](scripts/queries.js) directly into the Compass shell.

For a Compass-only import into an empty database, use one JSON array per collection. [demo.json](data/demo.json) contains five named arrays. Save each array, including its brackets, as a separate JSON file with the corresponding collection name. Importing the entire file at once would create a single document.

1. Create the `bimo` database with `users` as the first collection. Add `titles`, `subscriptions`, `watch_history` and `ratings`.
2. Open each collection and choose **Add Data → Import JSON or CSV file**. Select its matching file and import once.
3. Refresh the sidebar and compare the document counts with the table below. Paste the contents of [queries.js](scripts/queries.js) into the embedded shell to check the results.

## Run from a terminal

Use MongoDB Shell (`mongosh`) with a running MongoDB server. Open a terminal in the folder containing this README. The commands assume a local server on port 27017.

### 1. Load the data once

```sh
mongosh "mongodb://127.0.0.1:27017/bimo" --norc --file scripts/seed.js
```

The script reads [data/demo.json](data/demo.json) as MongoDB Extended JSON and checks the document counts and IDs before writing. It stops if the `bimo` database already contains collections. It never drops a collection or deletes data. If a load is interrupted, inspect the database before retrying.

### 2. Run the three read queries

```sh
mongosh "mongodb://127.0.0.1:27017/bimo" --norc --file scripts/queries.js
```

You can repeat this step without loading the data again. Both scripts select `bimo` explicitly. To use Atlas, replace the local URI with your cluster URI and use an interactive password prompt.

| Query | Expected result |
| --- | --- |
| Q1 · Resume playback | U001 can resume The Last Tram at 1,840 seconds with Kazakh selected. |
| Q2 · Check access | U001 has Plus at noon UTC on 21 December 2026. The subscription ends at midnight UTC on 1 January 2027. |
| Q3 · Open a movie | M001 has two votes totalling 13 points. The average is 6.5 out of 10. |

Q2 uses a fixed time so the result stays reproducible. Access includes the start time and excludes the end time.

## Demo data

| Collection | Documents | Example |
| --- | ---: | --- |
| users | 50 | [U001](data/samples/users.json) |
| titles | 50 | [M001](data/samples/titles.json) |
| subscriptions | 50 | [S001](data/samples/subscriptions.json) |
| watch_history | 200 | [W001](data/samples/watch_history.json) |
| ratings | 100 | [R001](data/samples/ratings.json) |

The 450 synthetic documents include expired subscriptions, renewals, replays and movies without ratings. U002 has six unfinished sessions and five cached entries. The demo includes extra votes to exercise rating calculations. The report estimates production traffic separately.

## Diagrams

Open the [editable ERD](docs/a3/ERD.drawio) or [editable CRD](docs/a3/CRD.drawio) in diagrams.net.

![Entity relationship diagram](docs/a3/ERD.png)

![Collection relationship diagram](docs/a3/CRD.png)

