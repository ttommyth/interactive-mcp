# Notification validation

The notification schema rejects NUL bytes in the title and body before
node-notifier can pass them to a subprocess. The MCP client can correct the
invalid field and retry.

Run the schema tests without sending desktop notifications.

```sh
pnpm build
node --test tests/message-complete-notification.test.mjs
```
