---
title: What does silence from a server mean?
summary: CloudWatch lets each alarm decide how to treat missing data. Choose badly and a dead server looks healthy.
published: 2026-12-31
topic: Monitoring
project: sample-web
---

Suppose an alarm watches a health check that reports once a minute. The server then stops completely. No failing result arrives, because nothing is left to send one. Should the alarm fire?

In CloudWatch you answer that yourself, alarm by alarm, with a setting called `treat_missing_data`. The default is `missing`: if every data point is absent, the alarm moves to `INSUFFICIENT_DATA`, not to `ALARM`. If you only send notifications for `ALARM`, you hear nothing.

## Three alarms, three answers

The sample-web project has nine alarms and uses three different settings.

**The health check uses `breaching`.** The app reports every minute, so silence is itself a symptom. Missing data counts as a failure.

```hcl
resource "aws_cloudwatch_metric_alarm" "app_health_failed" {
  metric_name         = "HealthCheck"
  statistic           = "Minimum"
  period              = 60
  evaluation_periods  = 3
  datapoints_to_alarm = 2
  threshold           = 1
  comparison_operator = "LessThanThreshold"
  # No data means the instance or the monitor itself is down: treat as an outage.
  treat_missing_data = "breaching"
}
```

**Error logs and container restarts use `notBreaching`.** No errors reported is good news. The health check already covers the case where the whole server is gone.

**CPU, memory and disk use `missing`.** If the CPU figure disappears, you do not know whether the CPU is busy. "Unknown" is the accurate answer, and the health check raises the outage.

## A question to ask for each alarm

> If this metric stopped arriving right now, would I want to know from this alarm?

At least one alarm on every system should answer yes. If none does, a total failure is the one event you will not be told about.

## Then prove it

An alarm that has never fired is a guess. The project includes a script that causes the problems on purpose:

```bash
scripts/test_alarms.sh down     # scale the app to zero for five minutes
scripts/test_alarms.sh crash    # kill one container
scripts/test_alarms.sh disk     # fill the disk to about 85%
```

The `notify` option is worth a look too. It forces an alarm state only to check that the email arrives, which is a step people often forget. A new SNS email subscription delivers nothing until someone clicks the confirmation link.
