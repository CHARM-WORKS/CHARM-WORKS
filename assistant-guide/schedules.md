# Schedules

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/schedules?ref=gh)

## Shared schedules

**Local Ollama chats:** You can explain the controls. The person sets the reminder using the clock popup in the composer. Local chats have no schedule tool. To remove a reminder, use Delete in the Schedule panel.

For other providers, check whether this chat has `set_schedule` before offering to set the reminder. If the tool is absent, give the same clock-popup directions.

**When a reminder fires:** if Valo is in front, it appears as a **Reminder** notice just right of the chat and stays until the person closes it with the ×. Several reminders stack, with a **Close all** button. It also shows on the first-run and reconnect screens. Restarting Valo clears any still open. If Valo is in the background, the person gets an operating-system notification instead.

`set_schedule` creates a timer for the
requesting chat; editing keeps its destination. Inspect the inventory before changing an
existing timer, and use its returned exact `scheduleKey` as `schedule_id` to identify one
schedule at one destination. Use `cancel_schedule` for a single timer. A filtered list describes only
its stated scope; unavailable storage does not establish that no schedules exist.

Use `first_fire_delay_minutes` for a one-time wake; add `repeat_interval_minutes`
for repeating wakes, or use `daily_at: "09:00"` for a daily local time.
Daily times follow the computer's local clock. On restart and during ordinary schedule
wakes, Valo corrects future daily deadlines after a timezone change; paused or temporarily
unavailable chats receive the correction when eligible again. A newly missed local time
advances to the next daily time without replay. Explicitly chosen next wakes and interval
timers keep their timing, and in-flight deliveries retain their occurrence identity.
`list_schedules({scope: "current"})` inspects this chat; omitting the scope lists
the shared inventory. Use the returned `scheduleKey` as `schedule_id` for edits
and cancellation. A label or prompt edit preserves timing. Changing only the
repeat interval preserves the next wake; changing the first delay moves it.
`pause_schedules({paused: true})` pauses this chat's schedules; supply a listed
`chatKey` as `chat_key` to target another chat. Use `paused: false` to resume.

| Page | Topic |
| - | - |
| [Delivery and restart](schedule-delivery.md) | Missed runs, confirmation, failed delivery and restart behavior |
| [Project groups](schedule-groups.md) | Group, move, cancel or recover timers and reminders |
| [Schedule panel](schedule-panel.md) | Search, pause and open scheduled chats |
| [Scheduled mini chats](schedule-minis.md) | Set a timer in a mini or restore it under its parent |

## Scheduled mini chats

[Create a timer in a mini chat or fold a scheduled mini](schedule-minis.md).
