---
title: Rath GPT
summary: A generative AI app with a React interface and a Spring AI back end, for creating text, images, audio and video.
repo: https://github.com/rrrgit25/generative-ai-ui
stack: [React, Java, Spring Boot, Spring AI, Terraform, k3s, Helm, CloudFront]
order: 3
---

The React interface offers a chat view, a prompt editor and settings. Behind it, a Spring Boot service has a separate controller and service for each kind of content, so one provider can be replaced without touching the others.

On AWS, CloudFront and S3 serve the interface, and the back end runs on a single k3s node.

## What to look at first

- **The service interfaces** in `backend/src/main/java/com/genai/backend/service`, with their Spring AI implementations beside them.
- **The deploy script** in `deploy/remote-deploy.sh`, which rolls back if the Helm upgrade fails.
- **The operations guide** in `docs/OPERATIONS.md`, covering setup, objectives, alerts and cost.
