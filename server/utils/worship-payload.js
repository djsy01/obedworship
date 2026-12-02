const { error } = require('./sql');
const { resolveScripture } = require('./scripture');

function payload(input = {}) {
    const { opening_songs, celebration_songs, ...fields } = input;
    delete fields.scripture_ref;
    delete fields.scripture_text;
    if (Object.hasOwn(fields, 'scripture')) {
        const { scripture } = fields;
        if (typeof scripture !== 'string') throw error(400, '주제 말씀을 문자열로 입력해주세요.');
        const { ref, text } = scripture.trim() ? resolveScripture(scripture) : { ref: null, text: null };
        delete fields.scripture;
        fields.scripture_ref = ref;
        fields.scripture_text = text;
    }
    if (Object.hasOwn(fields, 'excluded_songs')) {
        if (!Array.isArray(fields.excluded_songs) || fields.excluded_songs.some(song => typeof song !== 'string')) {
            throw error(400, '제외할 곡 목록을 확인해주세요.');
        }
        fields.excluded_songs = JSON.stringify(fields.excluded_songs);
    }
    return { fields, lists: { opening: opening_songs, celebration: celebration_songs } };
}

module.exports = { payload };
