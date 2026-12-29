import assert from 'node:assert/strict';
import test from 'node:test';
import { z } from 'zod';
import { messageCompleteNotificationTool } from '../dist/tool-definitions/message-complete-notification.js';

const schema = z.object(messageCompleteNotificationTool.schema);
const notification = { projectName: 'Demo', message: 'Build complete.\n✓' };

for (const field of ['projectName', 'message']) {
  test('rejects NUL bytes in ' + field, () => {
    const result = schema.safeParse({ ...notification, [field]: 'a\0b' });
    assert.equal(result.success, false);
    assert.deepEqual(result.error.issues[0].path, [field]);
  });
}

test('preserves ordinary notification text', () => {
  assert.deepEqual(schema.parse(notification), notification);
});
