---
title: When should an alert wake you up?
summary: Error budgets turn "is this bad enough?" into arithmetic. Here is the calculation behind one paging rule.
published: 2026-12-31
topic: Monitoring
project: devopspro
---

An alert on "error rate above 1%" is easy to write and hard to live with. It fires for a ten-second blip at night, and it says nothing about whether users are really affected over time.

A better question is how fast you are using up the failures you have already agreed to accept.

## Start with the budget

DevOpsPro's objective is that 99.5% of requests succeed. That leaves 0.5% that may fail. Over 30 days, this is the **error budget**.

The **burn rate** compares the current error rate with that allowance:

| Burn rate | Error rate | 30-day budget lasts |
| --------- | ---------- | ------------------- |
| 1         | 0.5%       | 30 days             |
| 2         | 1%         | 15 days             |
| 14.4      | 7.2%       | About 2 days        |

At a burn rate of 1 you finish the month with nothing left, which is fine. At 14.4 a whole month's budget is gone in about two days, and 2% of it goes in a single hour. That is worth waking someone for.

## The rule

```yaml
- alert: ErrorBudgetFastBurn
  expr: >-
    devopspro:error_ratio:rate5m > (14.4 * 0.005)
    and devopspro:error_ratio:rate1h > (14.4 * 0.005)
  for: 2m
  labels: { severity: page }
```

The figure 14.4 and the two-window approach come from Google's [Site Reliability Workbook](https://sre.google/workbook/alerting-on-slos/).

## Why there are two windows

Each window covers the other's weakness.

- **The one-hour window** shows the problem is significant. A short spike barely moves it.
- **The five-minute window** shows the problem is still happening. Once errors stop, it drops quickly and the alert clears, instead of ringing for most of an hour after the fix.

## Not everything is a page

The same file has a rule for slow responses. It waits ten minutes and is labelled `severity: ticket`, because slowness can usually wait until morning. A service that is completely down pages after one minute.

Every rule also has a `runbook_url` pointing to the steps for that alert. If you cannot write down what a person should do when it fires, it probably should not page anyone.

## Try it on your own service

1. Choose an objective you could defend to a user, such as 99.5% over 30 days.
2. Subtract it from 100% to get the allowed error rate.
3. Multiply that by 14.4 for your paging threshold.
4. Require it over both one hour and five minutes.

One caution: with very little traffic, a few failed requests can cross any percentage. For a quiet service, add a minimum request count or send test traffic.
