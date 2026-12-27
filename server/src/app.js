import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import { openDatabase } from './database/database.js';
import { initializeDatabase } from './database/init.js';
import { authenticate, requireAdmin } from './middleware/auth.js';
import { complaintCategories, complaintStatuses, validateEmail } from './utils/validation.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export function createApp(options = {}) {
  const app = express();
  const db = options.db || initializeDatabase(openDatabase(options.dbPath));
  app.locals.db = db;

  app.use(helmet());
  app.use(cors({
    origin: process.env.CLIENT_URL || 'http://127.0.0.1:5173',
    credentials: true
  }));
  app.use(express.json({ limit: '100kb' }));
  app.use(cookieParser());
  app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 300, standardHeaders: 'draft-7', legacyHeaders: false }));

  const signToken = (user) => jwt.sign(
    { id: user.id, fullName: user.full_name, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );
  const setAuthCookie = (res, token) => res.cookie('token', token, {
    httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', maxAge: 8 * 60 * 60 * 1000
  });
  const publicUser = (row) => ({ id: row.id, fullName: row.full_name, email: row.email, role: row.role, createdAt: row.created_at });

  app.post('/api/auth/register', async (req, res, next) => {
    try {
      const { fullName, email, password } = req.body;
      if (!fullName || fullName.trim().length < 2) return res.status(400).json({ success:false, message:'Full name must be at least 2 characters' });
      if (!validateEmail(email)) return res.status(400).json({ success:false, message:'Valid email is required' });
      if (typeof password !== 'string' || password.length < 8) return res.status(400).json({ success:false, message:'Password must be at least 8 characters' });
      const exists = db.prepare('SELECT id FROM users WHERE email = ? COLLATE NOCASE').get(email.trim());
      if (exists) return res.status(409).json({ success:false, message:'An account with this email already exists' });
      const hash = await bcrypt.hash(password, 12);
      const result = db.prepare('INSERT INTO users (full_name, email, password_hash, role) VALUES (?, ?, ?, ?)')
        .run(fullName.trim(), email.trim().toLowerCase(), hash, 'Student');
      const user = db.prepare('SELECT * FROM users WHERE id = ?').get(result.lastInsertRowid);
      setAuthCookie(res, signToken(user));
      res.status(201).json({ success:true, user:publicUser(user) });
    } catch (error) { next(error); }
  });

  app.post('/api/auth/login', async (req, res, next) => {
    try {
      const { email, password } = req.body;
      if (!validateEmail(email) || typeof password !== 'string') return res.status(400).json({ success:false, message:'Email and password are required' });
      const user = db.prepare('SELECT * FROM users WHERE email = ? COLLATE NOCASE').get(email.trim());
      if (!user || !(await bcrypt.compare(password, user.password_hash))) return res.status(401).json({ success:false, message:'Invalid email or password' });
      setAuthCookie(res, signToken(user));
      res.json({ success:true, user:publicUser(user) });
    } catch (error) { next(error); }
  });

  app.post('/api/auth/logout', authenticate, (req, res) => {
    res.clearCookie('token', { httpOnly:true, sameSite:'strict', secure:process.env.NODE_ENV === 'production' });
    res.json({ success:true, message:'Logged out successfully' });
  });

  app.get('/api/auth/me', authenticate, (req, res) => {
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
    if (!user) return res.status(401).json({ success:false, message:'Session user not found' });
    res.json({ success:true, user:publicUser(user) });
  });

  app.post('/api/complaints', authenticate, (req, res, next) => {
    try {
      if (req.user.role !== 'Student') return res.status(403).json({ success:false, message:'Only students can submit complaints' });
      const { title, category, location, description } = req.body;
      if (!title?.trim() || title.trim().length > 120) return res.status(400).json({ success:false, message:'Title is required (maximum 120 characters)' });
      if (!complaintCategories.includes(category)) return res.status(400).json({ success:false, message:'Invalid complaint category' });
      if (!location?.trim() || location.trim().length > 150) return res.status(400).json({ success:false, message:'Location is required (maximum 150 characters)' });
      if (!description?.trim() || description.trim().length < 10) return res.status(400).json({ success:false, message:'Description must be at least 10 characters' });
      const result = db.prepare(
        'INSERT INTO complaints (student_id, title, category, location, description) VALUES (?, ?, ?, ?, ?)'
      ).run(req.user.id, title.trim(), category, location.trim(), description.trim());
      res.status(201).json({ success:true, complaint:db.prepare('SELECT * FROM complaints WHERE id = ?').get(result.lastInsertRowid) });
    } catch (error) { next(error); }
  });

  app.get('/api/complaints/my', authenticate, (req, res) => {
    if (req.user.role !== 'Student') return res.status(403).json({ success:false, message:'Student access required' });
    const search = (req.query.search || '').trim();
    let rows;
    if (search) rows = db.prepare(
      `SELECT * FROM complaints WHERE student_id = ? AND (title LIKE ? OR category LIKE ? OR location LIKE ?) ORDER BY created_at DESC`
    ).all(req.user.id, `%${search}%`, `%${search}%`, `%${search}%`);
    else rows = db.prepare('SELECT * FROM complaints WHERE student_id = ? ORDER BY created_at DESC').all(req.user.id);
    res.json({ success:true, complaints:rows });
  });

  app.get('/api/complaints/:id', authenticate, (req, res) => {
    const complaint = db.prepare('SELECT * FROM complaints WHERE id = ?').get(Number(req.params.id));
    if (!complaint) return res.status(404).json({ success:false, message:'Complaint not found' });
    if (req.user.role !== 'Administrator' && complaint.student_id !== req.user.id) return res.status(403).json({ success:false, message:'You can only view your own complaints' });
    const history = db.prepare(
      `SELECT h.*, u.full_name AS admin_name FROM complaint_status_history h
       JOIN users u ON u.id = h.admin_id WHERE h.complaint_id = ? ORDER BY h.changed_at DESC`
    ).all(complaint.id);
    res.json({ success:true, complaint, history });
  });

  app.get('/api/admin/dashboard/stats', authenticate, requireAdmin, (req, res) => {
    const counts = db.prepare(
      `SELECT COUNT(*) AS total,
       SUM(status='Pending') AS pending,
       SUM(status='In Progress') AS inProgress,
       SUM(status='Resolved') AS resolved,
       SUM(status='Rejected') AS rejected FROM complaints`
    ).get();
    res.json({ success:true, stats:counts });
  });

  app.get('/api/admin/complaints', authenticate, requireAdmin, (req, res) => {
    const { search='', status='', category='' } = req.query;
    let sql = `SELECT c.*, u.full_name AS student_name, u.email AS student_email
      FROM complaints c JOIN users u ON u.id = c.student_id WHERE 1=1`;
    const params = [];
    if (search) { sql += ' AND (c.title LIKE ? OR c.location LIKE ? OR u.full_name LIKE ?)'; params.push(`%${search}%`,`%${search}%`,`%${search}%`); }
    if (status) { sql += ' AND c.status = ?'; params.push(status); }
    if (category) { sql += ' AND c.category = ?'; params.push(category); }
    sql += ' ORDER BY c.created_at DESC';
    res.json({ success:true, complaints:db.prepare(sql).all(...params) });
  });

  app.get('/api/admin/complaints/:id', authenticate, requireAdmin, (req, res) => {
    const complaint = db.prepare(
      `SELECT c.*, u.full_name AS student_name, u.email AS student_email
       FROM complaints c JOIN users u ON u.id = c.student_id WHERE c.id = ?`
    ).get(Number(req.params.id));
    if (!complaint) return res.status(404).json({ success:false, message:'Complaint not found' });
    const history = db.prepare(
      `SELECT h.*, u.full_name AS admin_name FROM complaint_status_history h JOIN users u ON u.id = h.admin_id
       WHERE h.complaint_id = ? ORDER BY h.changed_at DESC`
    ).all(complaint.id);
    res.json({ success:true, complaint, history });
  });

  app.patch('/api/admin/complaints/:id/status', authenticate, requireAdmin, (req, res, next) => {
    try {
      const { status, remarks='' } = req.body;
      if (!complaintStatuses.includes(status)) return res.status(400).json({ success:false, message:'Invalid complaint status' });
      if (typeof remarks !== 'string' || remarks.length > 1000) return res.status(400).json({ success:false, message:'Remarks must be no more than 1000 characters' });
      const complaint = db.prepare('SELECT * FROM complaints WHERE id = ?').get(Number(req.params.id));
      if (!complaint) return res.status(404).json({ success:false, message:'Complaint not found' });
      db.prepare('UPDATE complaints SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(status, complaint.id);
      db.prepare(
        'INSERT INTO complaint_status_history (complaint_id, admin_id, old_status, new_status, remarks) VALUES (?, ?, ?, ?, ?)'
      ).run(complaint.id, req.user.id, complaint.status, status, remarks.trim());
      res.json({ success:true, complaint:db.prepare('SELECT * FROM complaints WHERE id = ?').get(complaint.id) });
    } catch (error) { next(error); }
  });

  app.use((req, res) => res.status(404).json({ success:false, message:'API endpoint not found' }));
  app.use((error, req, res, next) => {
    console.error(error);
    res.status(error.status || 500).json({ success:false, message:error.message || 'Internal server error' });
  });
  return app;
}
