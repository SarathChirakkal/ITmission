const jwt = require('jsonwebtoken');
const ACCESS_SECRET = 'your-access-secret';
const REFRESH_SECRET = 'your-refresh-secret';

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({ where: { Email: email } });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const hash = crypto.createHash('sha256').update(password + user.Salt).digest('hex');
  if (hash !== user.PasswordHash) return res.status(401).json({ message: 'Invalid credentials' });

  const accessToken = jwt.sign({ userId: user.UserID, role: user.RoleID }, ACCESS_SECRET, { expiresIn: '15m' });
  const refreshToken = jwt.sign({ userId: user.UserID }, REFRESH_SECRET, { expiresIn: '7d' });

  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: false, // set to true in production with HTTPS
    sameSite: 'strict',
    path: '/auth/refresh'
  });

  res.json({ accessToken });
});
