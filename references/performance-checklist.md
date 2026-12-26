# Performance Checklist

Measure first. Use this list to find what to measure and to confirm a fix, not as a list of changes to apply blindly.

## Core Web Vitals

Assess at the 75th percentile of real page loads, separately for mobile and desktop.

| Metric            | Good     | Poor     | Usual causes                                                     |
| ----------------- | -------- | -------- | ---------------------------------------------------------------- |
| LCP (loading)     | ≤ 2.5 s  | > 4.0 s  | Slow TTFB, late-discovered hero image, render-blocking CSS or JS |
| INP (interaction) | ≤ 200 ms | > 500 ms | Long tasks, heavy event handlers, large re-renders               |
| CLS (stability)   | ≤ 0.1    | > 0.25   | Media without dimensions, late banners, font swaps               |

INP replaced FID as a Core Web Vital in March 2024. Lab tools cannot measure INP directly; use field data, and Total Blocking Time as a lab proxy.

## Frontend

- [ ] The LCP image is in the initial HTML, not lazy-loaded, and has `fetchpriority="high"`.
- [ ] Images have `width` and `height`, a responsive `srcset` and a modern format.
- [ ] Below-the-fold images and embeds are lazy-loaded.
- [ ] JavaScript is split by route; unused dependencies are gone.
- [ ] Main-thread tasks over 50 ms are split or moved to a worker.
- [ ] Long lists are paginated or virtualized.
- [ ] Fonts are subset, preloaded only when critical, with a suitable `font-display`.

## Backend and data

- [ ] No N+1 queries on list endpoints; the query count per request is known.
- [ ] Every list endpoint is bounded by a limit.
- [ ] Slow queries were checked with the real plan, not only by reading the SQL.
- [ ] Connection pools fit the database limit across all instances.
- [ ] Calls to other services have timeouts; independent calls run in parallel.
- [ ] Slow work that the user need not wait for runs in a background job.

## TTFB diagnosis

Split the time before fixing it:

1. DNS, TCP and TLS high: distance or missing connection reuse. Consider a CDN or a closer region.
2. Server wait high: profile the handler. Check queries, external calls and cold starts, in that order.
3. Only the first request slow: cold start or empty cache.
4. Slow only under load: pool exhaustion, locks or CPU saturation.

```bash
curl -o /dev/null -s -w 'dns %{time_namelookup}\nconnect %{time_connect}\ntls %{time_appconnect}\nttfb %{time_starttransfer}\ntotal %{time_total}\n' https://example.com/
```

The values are cumulative from the start of the request; subtract neighbors to get each phase.

## Caching strategies

| Strategy               | How it works                                   | Fits                         | Main risk                         |
| ---------------------- | ---------------------------------------------- | ---------------------------- | --------------------------------- |
| Cache-aside            | Read cache, on a miss read the source and fill | Read-heavy data              | Stale entries, stampede on expiry |
| Write-through          | Write cache and source together                | Reads right after writes     | Slower writes                     |
| Write-behind           | Write cache, persist later                     | Bursty, loss-tolerant writes | Data loss on failure              |
| Stale-while-revalidate | Serve old value, refresh in the background     | Public content               | Briefly stale data                |

- [ ] The key includes every input that changes the result (tenant, user, locale, permissions).
- [ ] Expiry or invalidation is defined before the cache ships.
- [ ] Expirations have jitter, and one caller refreshes a hot key at a time.
- [ ] The hit rate is measured.

HTTP headers: hashed static assets use `public, max-age=31536000, immutable`; HTML uses `no-cache` (store but revalidate); private or sensitive responses use `no-store`.

## Measurement commands

```bash
npx lighthouse https://example.com --output=json --output-path=./report.json
node --cpu-prof server.js
```

```sql
EXPLAIN (ANALYZE, BUFFERS) SELECT ...;  -- PostgreSQL; ANALYZE executes the statement
```

## Anti-patterns

- Optimizing without a baseline, or reporting averages instead of p95 or p99.
- Adding a cache in front of a query that lacks an index.
- Measuring on a developer laptop with ten rows of data.
- Changing several things before measuring again.

## Sources

- Web Vitals: https://web.dev/articles/vitals
- PostgreSQL, Using EXPLAIN: https://www.postgresql.org/docs/current/using-explain.html
- HTTP Caching, RFC 9111: https://www.rfc-editor.org/rfc/rfc9111
