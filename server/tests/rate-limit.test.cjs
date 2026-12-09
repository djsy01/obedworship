const assert = require('node:assert/strict');
const { test } = require('node:test');
const { serve } = require('./support/http.cjs');

test('GET /auth/session returns rate limit headers without a token', async t => {
    const request = await serve(t);
    const response = await request('/auth/session');
    await response.text();
    assert.equal(response.status, 200);
    assert.ok(response.headers.has('ratelimit-policy') || response.headers.has('ratelimit'));
});
