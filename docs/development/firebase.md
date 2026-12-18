# Firebase foundation

`firebase.json` configures the Firestore emulator on port 8080. `firestore.rules` scopes user data to the authenticated owner, restricts allowed fields, validates canonical content IDs, and makes test attempts immutable after creation. `firestore.indexes.json` contains the current index configuration and disables indexing on packed card/tombstone fields.

Install Java 21 to run `npm run test:rules`. The command starts a local Firestore emulator using the non-production `demo-hola-espanol` project ID. The same test runs in CI with Java installed. Current environment status should be marked **Configured** for emulator setup and **Blocked (missing Java)** for local execution where Java is unavailable.

No production Firebase project, credentials, or paid infrastructure are configured. Before a later integration, create a project, verify the intended plan and quotas in the console, and configure client project identifiers through the approved environment mechanism. Never commit service account keys or production secrets.
