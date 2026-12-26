---
name: sql-query-optimization
description: Diagnoses and fixes slow SQL by reading execution plans, designing indexes and rewriting queries, with measurements before and after. Use when a query is slow, an EXPLAIN plan needs interpreting, an index is proposed or unused, pagination or COUNT degrades with size, or the database shows locks or high CPU. Covers PostgreSQL first, with MySQL, SQL Server and SQLite notes. For slowness not yet traced to the database use performance-optimization.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: domain
---

# SQL Query Optimization

## Overview

The database already knows why a query is slow; the plan says so. Read the plan, find the step where the time or the row estimate goes wrong, change one thing and measure again.

## When to Use

- A named query, endpoint or report is slow
- A plan or an index proposal needs review
- Performance fell as a table grew

**When NOT to use:** the delay is not in the database, the table is tiny, or the schema itself is wrong for the use case.

## Inputs

Engine and version, the exact query with real parameters, table sizes, current indexes, and the plan. If the plan is missing, ask for it or give the command. Do not diagnose from the SQL text alone, unless you label the result a hypothesis.

## Process

1. **Find the right query.** Rank by total time (calls × mean), not by the slowest single run. PostgreSQL: `pg_stat_statements`.
2. **Get the real plan** with production-like data and parameters:
   ```sql
   EXPLAIN (ANALYZE, BUFFERS) SELECT ...;
   ```
   `ANALYZE` **executes the statement**. For writes, wrap it in `BEGIN; ... ROLLBACK;` on a safe copy; locks and side effects still occur while it runs.
3. **Locate the problem.** Compare estimated and actual rows, and find the node with the most time of its own. Multiply per-loop time and rows by `loops`.
4. **Change one thing,** from cheapest to most expensive: statistics, query, index, schema.
5. **Measure again** several times with a warm cache, then check that writes and other queries did not get worse.

## Reading a plan

| What you see | What it means | First move |
|---|---|---|
| Seq Scan returning few rows of a large table | No usable index | Index the filter columns, or make the predicate sargable |
| Seq Scan returning most of the table | Usually correct | Return fewer rows, or accept it |
| Estimate far from actual (10× or more) | Stale or missing statistics, correlated columns | `ANALYZE`, then extended statistics |
| Nested Loop with a very high `loops` | Bad estimate or missing index on the inner side | Fix the estimate or index the join column |
| Large `Rows Removed by Filter` | The index does not cover the condition | Add the column to the index, or use a partial index |
| `Sort Method: external merge Disk` | The sort does not fit in `work_mem` | An index that gives the order, fewer rows, then memory |
| Many `Heap Fetches` in an Index Only Scan | Visibility map is out of date | Vacuum |

## Index design

- **Column order: equality first, then the sort or range column.** For `WHERE tenant_id = ? AND status = ? ORDER BY created_at DESC LIMIT 20`, use `(tenant_id, status, created_at DESC)`.
- A B-tree index on `(a, b)` serves `a` and `a, b`, and in general not `b` alone.
- **Partial index** for a small, hot subset: `WHERE status = 'pending'`.
- **Covering index** (`INCLUDE`) when a frequent query needs one or two more columns.
- **Index foreign keys** used in joins or cascading deletes. PostgreSQL does not do it for you.
- Every index slows writes and takes space. Before adding one, check whether an existing index can be extended; before dropping one, check its use on every replica and across a full business cycle.
- In production use `CREATE INDEX CONCURRENTLY` (PostgreSQL). It cannot run inside a transaction, and a failed build leaves an invalid index that must be dropped.

## Query rewrites

| Slow pattern | Better |
|---|---|
| `WHERE date(created_at) = '2026-01-15'` | `created_at >= '2026-01-15' AND created_at < '2026-01-16'` |
| `WHERE lower(email) = ?` with a plain index | An expression index on `lower(email)` |
| `LIKE '%text%'` | Trigram or full-text index |
| `OFFSET 100000 LIMIT 20` | Keyset: `WHERE (created_at, id) < (?, ?) ORDER BY created_at DESC, id DESC LIMIT 20` |
| `SELECT *` | Only the columns in use |
| One query per row from the application | One join, or one query with a list of keys |
| `NOT IN (subquery)` | `NOT EXISTS`. If the subquery returns a NULL, `NOT IN` returns no rows, while `NOT EXISTS` still returns the unmatched ones, so confirm which result is intended |
| `COUNT(*)` on every page view | An estimate, a maintained counter, or "more than N" |

Confirm that a rewrite returns the same rows, including NULLs, duplicates and ties in the order.

Worked cases and commands for other engines: [Plans and engine notes](references/plans-and-engines.md).

## Safety

Diagnose with read-only statements. Creating or dropping indexes, changing settings, ending sessions and running `ANALYZE` on writes in production need approval. Treat query samples as sensitive: they can hold personal data.

## Output

```
Query:     <identifier, calls per day, mean and p95>
Cause:     <plan node and evidence>
Change:    <exact SQL>
Result:    <time and buffers before → after, same parameters>
Cost:      <write overhead, size, lock behavior>
Rollback:  <exact SQL>
```

## Verification

- [ ] The diagnosis cites a real plan, or is labeled a hypothesis
- [ ] Before and after used the same data, parameters and cache state
- [ ] The rewritten query returns the same rows
- [ ] The plan is suitable and fast enough for typical and for unusual parameter values, whether or not it uses the new index
- [ ] Write cost and index size were considered
- [ ] The migration avoids long locks and has a rollback
