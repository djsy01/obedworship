const { test } = require('node:test');
const assert = require('node:assert/strict');
const { resolveScripture } = require('../utils/scripture');
const { payload } = require('../utils/worship-payload');

const mark = [
    '1 예수께서 다시 회당에 들어가시니 한쪽 손 마른 사람이 거기 있는지라',
    '2 사람들이 예수를 고발하려 하여 안식일에 그 사람을 고치시는가 주시하고 있거늘',
    '3 예수께서 손 마른 사람에게 이르시되 한 가운데에 일어서라 하시고',
    '4 그들에게 이르시되 안식일에 선을 행하는 것과 악을 행하는 것, 생명을 구하는 것과 죽이는 것, 어느 것이 옳으냐 하시니 그들이 잠잠하거늘',
];
for (const input of ['마가복음 3장 1~4절', '마가복음 3장 1-4절', '마가복음 3:1-4', '막 3:1~4', '막3장1~4절']) {
    test(input, () => assert.deepEqual(resolveScripture(input), {
        ref: '마가복음 3:1-4', text: mark.join('\n'),
    }));
}
for (const input of ['막 3:1', '마가복음 3장 1절', '막 3:1-1']) {
    test(input, () => assert.deepEqual(resolveScripture(input), {
        ref: '마가복음 3:1', text: mark[0],
    }));
}
test('시편 23편 1~6절', () => {
    const { ref, text } = resolveScripture('시편 23편 1~6절');
    assert.equal(ref, '시편 23:1-6');
    assert.match(text, /^1 여호와는 나의 목자시니/);
    assert.match(text, /여호와의 집에 영원히 살리로다$/);
});
for (const [input, part] of [
    ['없는책 1:1', /성경 책/],
    ['막 17:1', /장/],
    ['막 3:36', /절/],
    ['막 3:1-36', /30절/],
    ['시편 119:1-31', /30절/],
    ['막 3:4-1', /끝 절/],
    ['막 3:1-4:2', /한 장/],
]) {
    test(`400 for ${input}`, () => assert.throws(() => resolveScripture(input), { status: 400, message: part }));
}
test('30 verses are allowed', () => {
    const { ref, text } = resolveScripture('시편 119:2-31');
    assert.equal(ref, '시편 119:2-31');
    assert.deepEqual(text.split('\n').map(line => Number(line.split(' ')[0])), Array.from({ length: 30 }, (_, i) => i + 2));
});
test('payload clears both fields for blank scripture', () => {
    for (const scripture of ['', '  \t']) {
        assert.deepEqual(payload({ scripture }).fields, { scripture_ref: null, scripture_text: null });
    }
});
test('payload ignores direct writes and retains omitted scripture', () => {
    assert.deepEqual(payload({ title: '집회', scripture_ref: '임의', scripture_text: '임의' }).fields, { title: '집회' });
    assert.deepEqual(payload({ scripture: '막 3:1', scripture_text: '임의' }).fields, {
        scripture_ref: '마가복음 3:1', scripture_text: mark[0],
    });
    assert.throws(() => payload({ scripture: null }), { status: 400 });
});
