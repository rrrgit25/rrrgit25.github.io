---
title: Test your course content like code
summary: A typo in a lesson is annoying. A lab that cannot be finished loses the learner. Automated tests catch both kinds.
published: 2026-12-31
topic: Testing
project: devops-academy
---

DevOps Academy has labs where you type commands into a simulated terminal to fix a broken server. Each step accepts several correct answers, written as regular expressions:

```kotlin
LabStep(
    "nginx is running. Show the last 20 lines of /var/log/nginx/error.log.",
    "tail -n 20 <file>",
    listOf("""^(sudo )?tail (-n ?20|-20) /var/log/nginx/error\.log$"""),
    // simulated output follows
)
```

That accepts `tail -n 20`, `tail -n20` and `tail -20`, with or without `sudo`. It is friendly to learners, and also easy to get wrong. One misplaced character and nobody can pass the step.

## Keep the logic away from the screen

The terminal is a single function. It takes the lab, the current step, what was typed and the history, and returns the lines to show and whether to move on:

```kotlin
data class LabResult(
    val lines: List<TerminalLine>,
    val advance: Boolean = false,
    val clearScreen: Boolean = false,
)
```

It does not know about Android, storage or the user interface. A test can call it directly, with no emulator, and run in milliseconds.

## Play every lab in a test

With that in place, each lab gets a known solution, and a test types it in from start to finish. If any step fails to advance, the build fails. Adding a lab means adding its solution too, so the check cannot be skipped by accident.

A second set of tests looks at the content as data:

- No two lessons or questions share an ID.
- Every quiz's correct answer is one of its options.
- Every regular expression is valid.

None of these need to understand the lesson. They catch the mistakes that creep in when you copy an old question and forget to change one field.

## The idea works beyond apps

Anything you write by hand and a program reads can be tested this way: translation files, configuration, documentation. This website does the same. An article without a title or date stops the build, and a test follows every internal link before the site is published.

A good place to start is the last content bug a reader reported. Write the check that would have caught it.
