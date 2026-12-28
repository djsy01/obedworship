const assert = require('node:assert/strict');
const { test } = require('node:test');
const { images, upload } = require('../security/uploads');
const { pdf, png, svg } = require('./support/file-fixtures.cjs');

const [, validate] = upload('file', images, 8);

test('image uploads accept valid PNG and static SVG', async t => {
    for (const [name, buffer, mimetype] of [
        ['icon.png', png, 'image/png'], ['icon.svg', Buffer.from(svg), 'image/svg+xml'],
    ]) {
        await t.test(name, async () => {
            const file = { buffer, originalname: name, mimetype: 'application/octet-stream' };
            let accepted = false;
            await validate({ file }, null, () => { accepted = true; });
            assert.equal(accepted, true);
            assert.equal(file.mimetype, mimetype);
        });
    }
});

test('image uploads reject active SVG and disguised files', async t => {
    const root = '<svg xmlns="http://www.w3.org/2000/svg"';
    for (const [label, name, mimetype, content] of [
        ['script element', 'icon.svg', 'image/svg+xml', `${root}><script/></svg>`],
        ['onload attribute', 'icon.svg', 'image/svg+xml', `${root} onload=""/>`],
        ['external href', 'icon.svg', 'image/svg+xml', `${root}><image href="https://example.invalid/icon.png"/></svg>`],
        ['DOCTYPE', 'icon.svg', 'image/svg+xml', `<!DOCTYPE svg>${root}/>`],
        ['text named PNG', 'icon.png', 'image/png', 'plain text'],
        ['PDF named PNG', 'icon.png', 'image/png', pdf],
    ]) {
        await t.test(label, async () => {
            const file = { buffer: Buffer.from(content), originalname: name, mimetype };
            await assert.rejects(validate({ file }, null, assert.fail), { status: 415 });
        });
    }
});
