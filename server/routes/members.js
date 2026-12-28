const router = require('express').Router();
const { rows, one, error } = require('../utils/sql');
const { contentWrites } = require('../utils/content');
const { isStaff, staff } = require('../security/access');
const { emailAddress } = require('../security/accounts');
const { upload, images } = require('../security/uploads');
const { saveFile } = require('../utils/files');
const { withRelations, registerRelations } = require('../utils/member-relations');

async function memberResponse(member, canViewUserId) {
    const response = await withRelations(member);
    if (!canViewUserId) delete response.user_id;
    return response;
}

router.get('/', async (req, res) => {
    const canViewUserId = isStaff(req.user);
    const values = [canViewUserId && req.query.active !== 'true'];
    let sql = 'SELECT * FROM members WHERE (is_active = 1 OR ?)';
    if (req.query.affiliation) {
        sql += ' AND affiliation = ?';
        values.push(req.query.affiliation);
    }
    const members = await rows(sql, values);
    res.json(await Promise.all(members.map(member => memberResponse(member, canViewUserId))));
});
router.get('/user-lookup', staff, async (req, res) => {
    const email = emailAddress(req.query.email, 255);
    const [user] = await rows('SELECT id, name FROM users WHERE LOWER(email) = ? LIMIT 1', [email]);
    if (!user) throw error(404, '해당 이메일의 사용자를 찾지 못했습니다.');
    res.json({ success: true, data: { id: user.id, name: user.name } });
});
router.get('/:id', async (req, res) => {
    const canViewUserId = isStaff(req.user);
    const member = await one('SELECT * FROM members WHERE id = ? AND (is_active = 1 OR ?)',
        [req.params.id, canViewUserId]);
    res.json(await memberResponse(member, canViewUserId));
});
router.post('/upload-photo', ...upload('photo', images, 8), async (req, res) => {
    res.json({ photo_url: await saveFile(req.file) });
});
registerRelations(router);
contentWrites(router, 'members');
module.exports = router;
