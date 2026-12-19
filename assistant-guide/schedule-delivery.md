# Delivery and restart

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/schedule-delivery?ref=gh)

Listings include delivery evidence and errors. **Awaiting delivery confirmation** means
delivery acceptance is unresolved. Inspect occurrence evidence before changing the schedule;
do not resend just because confirmation is missing.
A confirmed unsent failure stops the schedule and records `refused` occurrence evidence.
It does not retry automatically; you can explicitly re-enable or reschedule it. An
`ambiguous` occurrence has no such proof and remains blocked from re-enabling.

Saved future deadlines survive restart, with the [local-daily timezone correction](schedules.md).
Missed occurrences are not sent to the assistant
when Valo reopens: repeating timers advance to their next future time, and missed one-time
timers remain marked **Missed** for inspection, rescheduling or cancellation. Repeating timers
remain scheduled and show that a run was missed. One startup notice reports newly missed
runs; the panel identifies affected chats without opening automatically.
Deliberate pause accrues no owed runs. Archiving a chat cancels that chat's schedules.

A due message during normal use still goes through the shared message door, including into
a busy chat. Publication, provider acceptance and completion are different facts; uncertain
provider consumption never authorizes automatic resend. Scheduling does not depend on the
destination being the focused chat or its screen being loaded.
