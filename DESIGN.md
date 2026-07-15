# DESIGN DOCUMENT

## Overview

The application is designed as a monolithic service consisting of:

- Node.js API Server
- MongoDB primary datastore
- Redis cache and rate limiter
- Angular frontend

The architecture intentionally avoids microservices due to assignment scope.

---

# Short Code Generation

Generated short codes use cryptographically secure random generation.

Characteristics:

- Maximum length: 8 characters
- URL safe
- Non-sequential
- Non-enumerable

A MongoDB unique index exists on the `code` field.

If a duplicate key error occurs during insertion, a new code is generated and insertion is retried.

This guarantees collision-free code generation even under concurrent load.

Custom aliases share the same namespace as generated codes and therefore use the same unique index protection.

---

# Concurrency Guarantees

## URL Creation

The implementation does not use:

```text
findOne()
insertOne()
```

because this creates a race condition.

Instead:

- Mongo unique indexes guarantee uniqueness.
- Duplicate insertions are retried.

---

## Click Counts

Click counts use MongoDB atomic updates:

```text
$inc
```

instead of:

```text
read -> modify -> write
```

This guarantees exact counts even under heavy concurrent traffic.

---

# Caching Strategy

The redirect endpoint is the hot path.

Redis stores:

```text
code -> destination
```

mapping.

Example:

```text
url:abc123
```

TTL:

```text
3600 seconds (1 hour)
```

Reasoning:

- Redirect traffic tends to be highly repetitive.
- One hour significantly reduces Mongo reads.
- Cache memory usage remains bounded.

---

# Cache Invalidation

## PATCH

When a destination changes:

1. MongoDB update executes.
2. Redis key is deleted.

The next redirect reloads the latest value from MongoDB.

---

## DELETE

When a URL is deleted:

1. MongoDB soft delete executes.
2. Redis key is deleted.

Subsequent requests return:

```text
410 Gone
```

---

# Click Event Model

Each redirect writes a click event.

Schema:

```text
urlId
timestamp
referrer
userAgent
```

Example:

```json
{
    "urlId": "...",
    "timestamp": "...",
    "referrer": "direct",
    "userAgent": "Mozilla/5.0"
}
```

---

# Analytics Indexes

## Stats Endpoint

Query pattern:

```text
urlId + timestamp
```

Index:

```text
{ urlId: 1, timestamp: 1 }
```

This supports efficient time-range aggregation.

---

## Referrer Endpoint

Query pattern:

```text
urlId + referrer
```

Index:

```text
{ urlId: 1, referrer: 1 }
```

This supports top-referrer aggregation queries.

---

# Rate Limiting

Redis-backed rate limiting was selected because:

- survives process restart
- works across multiple instances
- shared between containers

Limits:

## Redirect Endpoint

```text
100 requests/minute/IP
```

## URL Creation Endpoint

```text
20 requests/minute/user
```

Exceeded limits return:

```text
429 Too Many Requests
```

with:

```text
Retry-After
```

header.

---

# Security

Implemented:

- Password hashing
- JWT Authentication
- Ownership validation
- Input validation
- Rate limiting

Every mutation validates ownership before execution.

---

# Scaling Bottlenecks

At 100x traffic the first bottleneck is expected to be:

## Click Event Writes

Every redirect creates an analytics event.

Potential improvements:

- Kafka event queue
- Batch writes
- Click aggregation pipeline

---

## Redis Memory Usage

Very large traffic volumes increase cache pressure.

Potential improvements:

- Redis Cluster
- Adaptive TTL strategy

---

## MongoDB Analytics Queries

Large datasets eventually require:

- Materialized views
- Pre-aggregated metrics
- OLAP analytics storage

---

# Trade-offs

The implementation intentionally prioritizes:

- correctness
- concurrency safety
- cache consistency

over:

- visual polish
- advanced analytics
- distributed systems complexity

---

# Future Improvements

- Kafka-based click ingestion
- Redis Cluster
- Geo IP analytics
- Background aggregation workers
- Prometheus metrics
- OpenTelemetry tracing
- Horizontal scaling

---

# What Was Left Out

The assignment scope intentionally excluded:

- QR codes
- Billing
- Teams
- Custom domains
- Microservices

These features add complexity without improving the evaluated requirements.
