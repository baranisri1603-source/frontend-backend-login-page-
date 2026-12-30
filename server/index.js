import express from 'express';

const app = express();
const port = process.env.PORT || 3001;
const demoAccount = {
  email: 'demo@northstar.dev',
  password: 'Welcome2026!',
};

app.use(express.json({ limit: '10kb' }));

app.post('/api/login', (request, response) => {
  const { email, password } = request.body ?? {};

  if (typeof email !== 'string' || typeof password !== 'string') {
    return response.status(400).json({
      message: 'Enter a valid email address and password.',
    });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail);

  if (!validEmail || password.length < 8) {
    return response.status(400).json({
      message: 'Enter a valid email address and a password of at least 8 characters.',
    });
  }

  if (
    normalizedEmail !== demoAccount.email ||
    password !== demoAccount.password
  ) {
    return response.status(401).json({
      message: 'That email and password combination did not match.',
    });
  }

  return response.json({
    user: {
      email: demoAccount.email,
      name: 'Alex Morgan',
    },
  });
});

app.listen(port, () => {
  console.log(`Northstar demo API listening on http://localhost:${port}`);
});
