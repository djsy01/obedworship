const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const bookNames = require('./bible-books');
const { error } = require('./sql');

const reference = /^([^\d\s:~-]+)\s*(\d+)\s*[:장편]\s*(\d+)(?:\s*[~-]\s*(\d+))?\s*절?$/u;
let index;

function bibleIndex() {
    if (!index) {
        const chapters = new Set();
        const verses = new Map();
        for (const { book, chapter, verse, content } of JSON.parse(
            readFileSync(join(__dirname, '../data/bible.json'), 'utf8')
        )) {
            const chapterKey = `${book}:${chapter}`;
            chapters.add(chapterKey);
            verses.set(`${chapterKey}:${verse}`, content);
        }
        index = { chapters, verses };
    }
    return index;
}

function resolveScripture(input) {
    const match = typeof input === 'string' && reference.exec(input.trim());
    if (!match) throw error(400, '주제 말씀은 한 장의 구절로 입력해주세요. 예) 마가복음 3장 1~4절');
    const [, bookInput, chapterInput, startInput, endInput = startInput] = match;
    const book = bookNames.get(bookInput);
    if (!book) throw error(400, `성경 책 이름을 확인해주세요. (${bookInput})`);

    const [chapter, start, end] = [chapterInput, startInput, endInput].map(Number);
    const { chapters, verses } = bibleIndex();
    const chapterKey = `${book.abbreviation}:${chapter}`;
    if (!chapters.has(chapterKey)) throw error(400, `${book.name}의 장 번호를 확인해주세요. (${chapter}장)`);
    if (![start, end].every(Number.isSafeInteger)) throw error(400, '절 번호를 확인해주세요.');
    if (end < start) throw error(400, '끝 절은 시작 절보다 앞설 수 없습니다.');
    if (end - start >= 30) throw error(400, '주제 말씀은 최대 30절까지 입력할 수 있습니다.');

    const passage = [];
    for (let verse = start; verse <= end; verse++) {
        const content = verses.get(`${chapterKey}:${verse}`);
        if (content === undefined) throw error(400, `${book.name} ${chapter}장의 ${verse}절을 찾을 수 없습니다.`);
        passage.push(`${verse} ${content}`);
    }
    const ref = `${book.name} ${chapter}:${start}${end === start ? '' : `-${end}`}`;
    return { ref, text: passage.join('\n') };
}

module.exports = { resolveScripture };
