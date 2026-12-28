const assert = require('node:assert/strict');
const { test } = require('node:test');
const { serve } = require('./support/http.cjs');

test('API sets security headers on successful and missing routes', async t => {
    const request = await serve(t);

    for (const [path, status] of [['/', 200], ['/unknown-route', 404]]) {
        await t.test('GET ' + path, async () => {
            const response = await request(path);
            await response.text();
            assert.equal(response.status, status);
            assert.equal(response.headers.has('x-powered-by'), false);
            assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
            assert.equal(response.headers.get('referrer-policy'), 'no-referrer');
            assert.equal(response.headers.get('strict-transport-security'), 'max-age=31536000; includeSubDomains');
        });
    }
});
