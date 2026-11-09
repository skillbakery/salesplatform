# models/

Since Lab 14 the data lives in PostgreSQL (`server/db/schema.sql` is the model of
record), so this folder holds no runtime code. Row shapes returned by the API are
defined by the column lists at the top of each file in `services/`.
