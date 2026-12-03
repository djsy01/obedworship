const assert = require('node:assert/strict');
const { test } = require('node:test');
const jwt = require('jsonwebtoken');
const { serve } = require('./support/http.cjs');

test('member email lookup requires staff and returns only the matching account ID and name', async t => {
    const request = await serve(t);
    const db = require('../config/db');
    const { sessionVersion, secret } = require('../security/access');
    const roles = { 1: 'admin', 2: 'operator', 3: 'user' };
    const password_hash = 'mock-password-hash';
    const token = id => jwt.sign({ id, version: sessionVersion({ password_hash }) }, secret);
    const email = 'member@example.invalid';
    const atLimit = 'a'.repeat(244) + '@example.io';
    const user = { id: 3, name: 'Test Member' };
    const lookup = t.mock.fn(value => [email, atLimit].includes(value) ? [user] : []);
    t.mock.method(db, 'execute', async (sql, [value]) => {
        if (sql.includes('is_active = 1') && sql.includes('FROM users')) {
            return [[{ id: value, role: roles[value], password_hash }]];
        }
        assert.equal(sql, 'SELECT id, name FROM users WHERE LOWER(email) = ? LIMIT 1');
        return [lookup(value)];
    });
    const path = '/members/user-lookup';
    const search = (value, id) => request(path + '?email=' + encodeURIComponent(value), { token: id && token(id) });

    for (const [id, status] of [[undefined, 401], [3, 403]]) {
        const response = await search(email, id);
        assert.equal(response.status, status);
        await response.text();
    }
    for (const query of ['', '?email=invalid', '?email=' + 'a' + atLimit, '?email=a%40b.c&email=b%40b.c']) {
        const response = await request(path + query, { token: token(2) });
        assert.equal(response.status, 400);
        assert.deepEqual(await response.json(), { message: '이메일을 확인해주세요.' });
    }
    assert.equal(lookup.mock.callCount(), 0);

    for (const [id, value] of [[1, email], [2, '  MEMBER@EXAMPLE.INVALID  '], [2, atLimit]]) {
        const response = await search(value, id);
        assert.equal(response.status, 200);
        assert.deepEqual(await response.json(), { success: true, data: user });
    }
    const partial = await search('ember@example.invalid', 2);
    assert.equal(partial.status, 404);
    assert.deepEqual(await partial.json(), { message: '해당 이메일의 사용자를 찾지 못했습니다.' });
});
