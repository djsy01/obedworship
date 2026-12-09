const assert = require('node:assert/strict');
const { test } = require('node:test');
const dotenv = require('dotenv');
const mysql = require('mysql2');

const configPath = require.resolve('../config/db');
const socketPath = '/var/run/mysqld/mysqld.sock';
const tcpOptions = { host: 'db.example.invalid', port: 3307 };
const cases = [
    ['uses the Unix socket when DB_SOCKET is set', socketPath, { socketPath }],
    ['uses TCP when DB_SOCKET is unset', undefined, tcpOptions],
    ['uses TCP when DB_SOCKET is empty', '', tcpOptions],
];

for (const [name, socket, transport] of cases) {
    test(name, t => {
        const originalEnv = process.env;
        process.env = {
            DB_HOST: 'db.example.invalid', DB_PORT: '3307', DB_USER: 'test-user',
            DB_PASS: 'test-password', DB_NAME: 'test-db',
        };
        if (socket !== undefined) process.env.DB_SOCKET = socket;
        t.after(() => {
            process.env = originalEnv;
            delete require.cache[configPath];
        });

        t.mock.method(dotenv, 'config', () => ({}));
        const createPool = t.mock.method(mysql, 'createPool', () => ({ promise: () => ({}) }));
        require(configPath);

        assert.deepEqual(createPool.mock.calls.map(call => call.arguments), [[{
            ...transport,
            user: 'test-user',
            password: 'test-password',
            database: 'test-db',
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0,
        }]]);
    });
}
