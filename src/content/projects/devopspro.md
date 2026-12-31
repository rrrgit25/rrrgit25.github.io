---
title: DevOpsPro
summary: A small Python service with a full delivery platform around it, from pull request checks to a canary release in production.
repo: https://github.com/rrrgit25/DevOpsPro
stack: [Python, FastAPI, Terraform, Kubernetes, Helm, Argo CD, GitHub Actions, Prometheus]
order: 1
---

The application is deliberately small. The interesting part is everything that carries it to production: tests and security scans, signed container images, GitOps, infrastructure as code and alerts based on a service level objective.

One AWS Free Tier machine running k3s hosts development, staging and production.

## What to look at first

- **The release workflow** in `.github/workflows/release.yml` verifies an image's signature, then promotes that same image through staging and production.
- **The alert rules** in `deploy/helm/devopspro/files/alerts.yml` page someone only when the error budget is burning quickly.
- **The runbook** in `docs/runbook.md` has a section for each alert, and each alert links to its section.

## Try it

With Docker installed, `make up` starts the service, Prometheus and Grafana on your own machine. `make help` lists the other commands.
