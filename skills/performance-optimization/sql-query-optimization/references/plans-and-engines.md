# Plans and engine notes

## Worked case (illustrative figures)

```sql
SELECT id, total FROM orders
WHERE customer_id = 42 AND status = 'open'
ORDER BY created_at DESC LIMIT 20;
```

Before:

```
Limit (actual time=812.4..812.4 rows=20 loops=1)
  -> Sort (actual time=812.4..812.4 rows=20 loops=1)
       Sort Key: created_at DESC
       -> Seq Scan on orders (actual time=0.03..811.9 rows=310 loops=1)
            Filter: ((customer_id = 42) AND (status = 'open'))
            Rows Removed by Filter: 4999690
```

The scan reads five million rows to keep 310. The fix gives the filter and the order in one index:

```sql
CREATE INDEX CONCURRENTLY idx_orders_customer_status_created
  ON orders (customer_id, status, created_at DESC);
```

After, the plan is an Index Scan that stops at 20 rows, with no Sort node.

## PostgreSQL commands

```sql
-- Queries by total time (needs the pg_stat_statements extension)
SELECT calls, round(mean_exec_time::numeric, 1) AS mean_ms,
       round(total_exec_time::numeric) AS total_ms, left(query, 120) AS query
FROM pg_stat_statements ORDER BY total_exec_time DESC LIMIT 20;

-- Indexes with few scans since the last statistics reset, on this server only
SELECT relname, indexrelname, idx_scan, pg_size_pretty(pg_relation_size(indexrelid)) AS size
FROM pg_stat_user_indexes ORDER BY idx_scan, pg_relation_size(indexrelid) DESC;

-- Who blocks whom
SELECT pid, pg_blocking_pids(pid) AS blocked_by, state, left(query, 80) AS query
FROM pg_stat_activity WHERE cardinality(pg_blocking_pids(pid)) > 0;

-- Correlated columns that the planner treats as independent
CREATE STATISTICS st_orders (dependencies) ON city, postal_code FROM addresses;
ANALYZE addresses;
```

Unique indexes enforce a rule even with zero scans; do not drop them for lack of use.

## Other engines

| Task | MySQL 8 | SQL Server | SQLite |
|---|---|---|---|
| Plan | `EXPLAIN ANALYZE SELECT ...` | Actual execution plan; `SET STATISTICS IO, TIME ON` | `EXPLAIN QUERY PLAN` |
| Ranking | `performance_schema`, `sys.statement_analysis`, slow query log | Query Store | Time in the application |
| Covering index | Add the columns to the key; InnoDB secondary indexes already hold the primary key | `INCLUDE (...)` | Add the columns to the key |
| Partial index | Not available | Filtered index | `WHERE` clause |
| Update statistics | `ANALYZE TABLE t` | `UPDATE STATISTICS t` | `ANALYZE` |

- **MySQL:** the table is stored in primary key order, so a random primary key makes inserts and every secondary index more expensive.
- **SQL Server:** a query that is fast alone and slow from the application often suffers from parameter sniffing; compare the two plans.
- **SQLite:** `SCAN` reads the whole table; `SEARCH ... USING INDEX` does not.

## Sources

- PostgreSQL, Using EXPLAIN: https://www.postgresql.org/docs/current/using-explain.html
- PostgreSQL, CREATE INDEX: https://www.postgresql.org/docs/current/sql-createindex.html
- MySQL, EXPLAIN: https://dev.mysql.com/doc/refman/8.4/en/explain.html
- SQLite, Query planning: https://www.sqlite.org/queryplanner.html
