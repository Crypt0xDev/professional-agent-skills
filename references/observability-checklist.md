# Observability Checklist

## Logs

- [ ] Structured (JSON) with timestamp, level, service, version and a correlation or trace ID.
- [ ] One event per meaningful outcome, with the identifiers needed to investigate.
- [ ] No secrets, tokens or personal data; redaction happens in the logger, not by hand.
- [ ] `error` means someone should look; expected failures use a lower level.

## Metrics

- [ ] Request-driven services expose rate, errors and duration as histograms.
- [ ] Resources (CPU, memory, pools, queues) expose utilization, saturation and errors.
- [ ] Labels are bounded: no user IDs, raw URLs or request IDs.
- [ ] At least one metric shows that the business flow works, such as completed orders.

## Traces

- [ ] Context propagates through HTTP calls, queues and background jobs.
- [ ] Database and external calls have spans; span names have low cardinality.
- [ ] The sampling policy keeps errors and slow requests.

## Alerts

- [ ] Alerts fire on symptoms that users feel, with a threshold and a duration.
- [ ] Each alert needs a human action, has an owner and links to a runbook.
- [ ] Each alert was triggered once on purpose.

## Pre-launch gate

- [ ] The new feature can be seen working, and failing, on a dashboard.
- [ ] The deployed version is visible in telemetry.
- [ ] Someone who did not write the feature can find a failed request from its ID.
- [ ] Retention and cost of the new telemetry are known.

## Sources

- OpenTelemetry documentation: https://opentelemetry.io/docs/
- Google SRE Book, Monitoring Distributed Systems: https://sre.google/sre-book/monitoring-distributed-systems/
