---
title: Interviewly
summary: A mock interview platform with an Angular interface, a Spring Boot API and a deployment path to Google Cloud.
repo: https://github.com/rrrgit25/interview-prep-platform
stack: [Angular, TypeScript, Java, Spring Boot, Flyway, PostgreSQL, Cloud Run]
order: 5
---

The API separates controllers, services and repositories, validates its input and returns errors in one consistent shape. Flyway manages the database schema.

It runs locally with an in-memory database, so you need no cloud account to try it. The production profile expects PostgreSQL on Cloud SQL and tokens from an identity provider.

## What to look at first

- **The interview package** in `backend/src/main/java/com/interviewprep/api/interview`, which holds the whole feature from controller to repository.
- **The two profiles**, `application-local.yml` and `application-prod.yml`, which show what changes between a laptop and the cloud.
