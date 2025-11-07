# Kelp Chronologicon — Node.js Backend

This is the PostgreSQL version of the Chronologicon Engine backend.

## SetUp
- Project configured to use **PostgreSQL** (pg + sequelize).
- DDL provided for PostgreSQL in `db/schema.sql`.
- Use `DATABASE_URL` env var or set up Postgres and provide connection.

## Quick setup (Postgres)

1. Install dependencies
```bash
npm install
```

2. Create Postgres database and run DDL
- Create DB (if not created):
```bash
createdb kelp_chronologicon
```

- Run the DDL:
```bash
# with DATABASE_URL set, or run directly against the DB
psql -d kelp_chronologicon -f db/schema.sql
```

3. Configure .env
Create `.env` and add:
```
DATABASE_URL=postgres://postgres:Admin123@localhost:5432/kelp_chronologicon
```

4. Start server
```bash
npm run dev
# or
npm start
```

5. Ingest sample data
```bash
curl -X POST -H 'Content-Type: application/json' -d '{"filePath":"./sample_historical_data.txt"}' http://localhost:3000/api/events/ingest
```

6. Check job status
```
GET /api/events/ingestion-status/:jobId
```

7. Try endpoints
```
GET /api/timeline/11111111-1111-4111-8111-111111111111
GET /api/events/search?name=phase
GET /api/insights/temporal-gaps?startDate=2023-01-01T00:00:00Z&endDate=2023-02-28T00:00:00Z
GET /api/insights/event-influence?sourceEventId=11111111-1111-4111-8111-111111111111&targetEventId=88888888-8888-4888-8888-888888888888
```

## Notes
- The ingestion job queue is in-memory (for demo).
- Sequelize config uses Postgres dialect. Ensure `pg` installed and Postgres server accessible.
