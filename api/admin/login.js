const crypto = require('crypto');

module.exports = (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'طريقة الطلب غير مسموحة' });
  }

  const password = req.body?.password;
  const correctPassword = process.env.DANDSH_ADMIN_PASSWORD;
  const secret = process.env.DANDSH_ADMIN_SECRET;

  if (!correctPassword || !secret) {
    return res.status(500).json({ error: 'إعدادات تسجيل الدخول غير مكتملة' });
  }

  const submitted = Buffer.from(String(password || ''));
  const expected = Buffer.from(correctPassword);

  if (
    submitted.length !== expected.length ||
    !crypto.timingSafeEqual(submitted, expected)
  ) {
    return res.status(401).json({ error: 'كلمة المرور غير صحيحة' });
  }

  const expires = Date.now() + 8 * 60 * 60 * 1000;
  const payload = Buffer.from(JSON.stringify({ exp: expires })).toString('base64url');
  const signature = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('base64url');

  res.setHeader(
    'Set-Cookie',
    `dandsh_admin_session=${payload}.${signature}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=28800`
  );

  return res.status(200).json({ success: true });
};
