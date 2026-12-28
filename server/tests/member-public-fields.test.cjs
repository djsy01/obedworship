const assert = require('node:assert/strict');
const { test } = require('node:test');
const jwt = require('jsonwebtoken');
const { serve } = require('./support/http.cjs');

test('member list and detail expose linked accounts only to staff', async t => {
    const request = await serve(t);
    const db = require('../config/db');
    const { sessionVersion, secret } = require('../security/access');
    const roles = { 1: 'admin', 2: 'operator', 3: 'user' };
    const password_hash = 'mock-password-hash';
    const token = id => jwt.sign({ id, version: sessionVersion({ password_hash }) }, secret);
    const profile = {
        id: 7, name: 'Test Member', affiliation: '청년부', photo_url: null,
        instagram_url: null, youtube_url: null, is_active: 1, display_order: 0,
        description: null, created_at: '2026-01-01', updated_at: '2026-01-01',
    };
    const secondProfile = { ...profile, id: 8, name: 'Unlinked Member' };
    const members = [{ ...profile, user_id: 3 }, { ...secondProfile, user_id: null }];
    const relations = {
        member_roles: [{ role_type: '찬양팀' }],
        member_worship_positions: [{ position_type: '싱어' }],
        member_step_positions: [],
    };
    t.mock.method(db, 'execute', async (sql, [id]) => {
        if (sql.includes('FROM users')) return [[{ id, role: roles[id], password_hash }]];
        if (sql.includes('FROM members')) return [sql.includes('id = ?') ? members.slice(0, 1) : members];
        const table = sql.split(' FROM ')[1].split(' ')[0];
        assert.ok(Object.hasOwn(relations, table), sql);
        return [relations[table]];
    });

    for (const [role, id, expectedMembers] of [
        ['anonymous', undefined, [profile, secondProfile]],
        ['user', 3, [profile, secondProfile]],
        ['operator', 2, members],
        ['admin', 1, members],
    ]) {
        const expected = expectedMembers.map(member => ({ ...member, ...relations }));
        for (const [path, body] of [['/members', expected], ['/members/7', expected[0]]]) {
            await t.test(`${role} GET ${path}`, async () => {
                const response = await request(path, { token: id && token(id) });
                assert.equal(response.status, 200);
                assert.deepEqual(await response.json(), body);
            });
        }
    }
});
