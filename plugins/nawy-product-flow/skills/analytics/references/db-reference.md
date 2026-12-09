# The product's database reference

Lives in `<workspace>/references/db/`, never in the plugin (it is the product's, and grows with every analysis).

```
references/db/
  README.md          the map: read this before every query
  queries/<name>.sql saved, checked queries (one per question that will come back)
```

## README.md format

```markdown
# <Product> database — reference
Engine: MySQL / Postgres / Mongo · Read via: Metabase (<url>) / direct · Last checked: <date>

## Core tables (the 10–15 that answer most questions)
| Table | One row = | Key columns | Notes |
|---|---|---|---|
| properties | one unit for sale | id, compound_id, developer_id, price, status, created_at | soft-deleted rows have deleted_at |

## Relations
compounds 1─n properties · developers 1─n compounds · … (or a Mermaid erDiagram)

## Business cases (how the business reads the data)
- "Active listing" = status = 'available' AND deleted_at IS NULL AND is_hidden = 0
- "Launch" = compound with launch_date in the period …

## Traps
- prices are in EGP piasters in table X; divide by 100
- phases are compounds with parent_id: count main projects only

## Saved queries
- queries/active-listings-by-developer.sql — what it answers
```

## Learning it

- **From code (read-only)**: the backend repo's entities, models or migrations (e.g. TypeORM `*.entity.ts`,
  Prisma `schema.prisma`, Django `models.py`); enums give status values; services show the business rules.
- **From the database** (`direct` mode, or the person runs these in Metabase):

```sql
-- 1. tables and sizes (MySQL; Postgres: pg_stat_user_tables)
SELECT table_name, table_rows FROM information_schema.tables
WHERE table_schema = DATABASE() ORDER BY table_rows DESC LIMIT 60;
-- 2. columns of the core tables
SELECT table_name, column_name, data_type, is_nullable FROM information_schema.columns
WHERE table_schema = DATABASE() AND table_name IN ('<t1>', '<t2>') ORDER BY table_name, ordinal_position;
-- 3. foreign keys
SELECT table_name, column_name, referenced_table_name, referenced_column_name
FROM information_schema.key_column_usage
WHERE table_schema = DATABASE() AND referenced_table_name IS NOT NULL;
```

- **From the person**: 3 questions they ask most often; the definitions their team uses ("what is an active
  listing?"). Business cases beat column names.

Never store logins, hosts with credentials or sample rows with personal data in the reference.
