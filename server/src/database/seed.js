import bcrypt from 'bcryptjs';

export function seedAdmin(db) {
  const email = process.env.ADMIN_EMAIL?.trim();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return;

  const existing = db.prepare('SELECT id FROM users WHERE email = ? COLLATE NOCASE').get(email);
  if (existing) return;

  const fullName = process.env.ADMIN_FULL_NAME?.trim() || 'System Administrator';
  const passwordHash = bcrypt.hashSync(password, 12);
  db.prepare(
    'INSERT INTO users (full_name, email, password_hash, role) VALUES (?, ?, ?, ?)'
  ).run(fullName, email, passwordHash, 'Administrator');
}
