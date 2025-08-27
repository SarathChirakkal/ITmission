const express = require('express');
const crypto = require('crypto');
const { PrismaClient } = require('@prisma/client');
const router = express.Router();
const prisma = new PrismaClient();

router.post('/signup', async (req, res) => {
  const { name, email, mobile, password, confirmPassword } = req.body;

  // Server-side validation
  if (!name || !email || !mobile || !password || !confirmPassword) {
    return res.status(400).json({ success: false, message: 'All fields are required' });
  }

  if (password !== confirmPassword) {
    return res.status(400).json({ success: false, message: 'Passwords do not match' });
  }

  if (!/^\d{10}$/.test(mobile)) {
    return res.status(400).json({ success: false, message: 'Mobile must be 10 digits' });
  }

  const existingUser = await prisma.user.findUnique({ where: { Email: email } });
  if (existingUser) {
    return res.status(409).json({ success: false, message: 'Email already registered' });
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.createHash('sha256').update(password + salt).digest('hex');

  const citizenRole = await prisma.role.findUnique({ where: { RoleName: 'Citizen' } });

  if (!citizenRole) {
    return res.status(500).json({ success: false, message: 'Citizen role not found in database' });
  }

  await prisma.user.create({
    data: {
      Name: name,
      Email: email,
      Mobile: mobile,
      Salt: salt,
      PasswordHash: hash,
      RoleID: citizenRole.RoleID,
      CreatedAt: new Date()
    }
  });

  res.json({ success: true, message: 'Signup successful' });
});

module.exports = router;


const jwt = require('jsonwebtoken');

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { Email: email } });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const hash = crypto.createHash('sha256').update(password + user.Salt).digest('hex');
  if (hash !== user.PasswordHash) return res.status(401).json({ message: 'Invalid credentials' });

  const accessToken = jwt.sign({ userId: user.UserID }, process.env.JWT_ACCESS_SECRET, { expiresIn: '15m' });
  const refreshToken = jwt.sign({ userId: user.UserID }, process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' });

  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: false, // set to true in production with HTTPS
    sameSite: 'strict',
    path: '/auth/refresh'
  });

  res.json({ accessToken });
});
