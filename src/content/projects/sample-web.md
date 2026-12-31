---
title: sample-web
summary: A Python web app on a single AWS server, with nine CloudWatch alarms and a script that sets them off on purpose.
repo: https://github.com/rrrgit25/aws-sample-web-cloudwatch
stack: [Python, Flask, Docker, Helm, k3s, Terraform, CloudWatch, Jenkins, Spinnaker]
order: 2
---

This is a complete, small deployment you can read in one sitting. Terraform creates the network, the server and the alarms. Helm installs a Flask app on k3s, a lightweight Kubernetes.

The design avoids services that bill from the first hour, such as a managed Kubernetes control plane, a NAT gateway or a load balancer.

## What to look at first

- **The alarms** in `terraform/cloudwatch.tf`, which open with a count of what they use against the free tier.
- **The alarm test script** in `scripts/test_alarms.sh`. It can crash a container, take the app down or fill the disk, so you know each alarm works.
- **The deployment guide** in `docs/DEPLOYMENT.md`, which goes step by step.

Free tier terms change and depend on your account, so check them before you apply the Terraform.
