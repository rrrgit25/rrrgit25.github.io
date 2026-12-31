---
title: DevOps Academy
summary: An offline Android app that teaches DevOps through 40 lessons, quizzes and labs in a simulated terminal.
repo: https://github.com/rrrgit25/devops-academy
stack: [Kotlin, Jetpack Compose, Material 3, DataStore, Robolectric]
order: 4
---

Nine tracks cover Linux, Git, Docker, CI/CD, infrastructure as code, Kubernetes, monitoring and cloud networking. There are 49 quiz questions, a cheat sheet of 48 commands, and six labs where you type real commands to fix a problem.

It works without a connection, and progress stays on the device.

## What to look at first

- **The lab engine** in `data/LabEngine.kt`, a simulated terminal in about 70 lines with no Android code in it.
- **The course content** in `data/content/`, written in a small Kotlin format that makes adding a lesson easy.
- **The content tests**, which catch duplicate IDs, impossible quiz answers and labs that cannot be finished.
