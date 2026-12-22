const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

function signToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
}

// ১. Student Login
router.post('/user/login', async (req, res) => {
  try {
    const { identifier, password } = req.body;
    if (!identifier || !password) {
      return res.status(400).json({ message: 'Student ID / Email and password are required.' });
    }

    const cleanId = identifier.trim();
    const [rows] = await db.query(
      `SELECT id, student_id, full_name, email, mobile_number, password_hash, status
       FROM students
       WHERE LOWER(student_id) = LOWER(?) OR LOWER(email) = LOWER(?)
       LIMIT 1`,
      [cleanId, cleanId]
    );

    if (rows.length === 0) {
      return res.status(401).json({ message: 'Invalid Student ID / Email or password.' });
    }

    const student = rows[0];
    const isMatch = await bcrypt.compare(password, student.password_hash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid Student ID / Email or password.' });
    }

    if (!student.status) {
      return res.status(403).json({ message: 'Your account has been deactivated by admin.' });
    }

    const token = signToken({
      id: student.id,
      student_id: student.student_id,
      role: 'user',
    });

    res.json({
      token,
      user: {
        id: student.id,
        student_id: student.student_id,
        full_name: student.full_name,
        email: student.email,
        mobile_number: student.mobile_number,
        role: 'user',
      },
    });
  } catch (err) {
    console.error('User login error:', err);
    res.status(500).json({ message: 'Server error during login.' });
  }
});

// ২. Student Signup (অটোমেটিক SID তৈরি হবে)
router.post('/user/signup', async (req, res) => {
  const conn = await db.pool.getConnection();
  try {
    const { full_name, email, mobile_number, password } = req.body;
    if (!full_name || !email || !mobile_number || !password) {
      return res.status(400).json({ message: 'All fields are required.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    }

    const [existing] = await conn.query(
      'SELECT id FROM students WHERE LOWER(email) = LOWER(?)',
      [email.trim()]
    );
    if (existing.length > 0) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    await conn.beginTransaction();

    const tempSid = `T${Date.now().toString(36)}${Math.floor(Math.random() * 1000)}`;
    const [insertRes] = await conn.query(
      `INSERT INTO students (student_id, full_name, email, mobile_number, password_hash)
       VALUES (?, ?, ?, ?, ?)`,
      [tempSid, full_name.trim(), email.trim().toLowerCase(), mobile_number.trim(), passwordHash]
    );

    const newId = insertRes.insertId;
    const finalStudentId = `SID${String(newId).padStart(3, '0')}`;

    await conn.query('UPDATE students SET student_id = ? WHERE id = ?', [finalStudentId, newId]);

    const [createdRows] = await conn.query(
      'SELECT id, student_id, full_name, email, mobile_number, status, reg_date FROM students WHERE id = ?',
      [newId]
    );

    await conn.commit();

    const newStudent = createdRows[0];
    res.status(201).json({
      message: `Registration successful! Your Student ID is ${newStudent.student_id}`,
      student: newStudent,
    });
  } catch (err) {
    await conn.rollback();
    console.error('User signup error:', err);
    res.status(500).json({
      message: err.sqlMessage || err.message || 'Server error during registration.',
    });
  } finally {
    conn.release();
  }
});
// ৩. Student Password Recovery
router.post('/user/recover-password', async (req, res) => {
  try {
    const { student_id, email, mobile_number, new_password } = req.body;
    if (!student_id || !email || !mobile_number || !new_password) {
      return res.status(400).json({ message: 'All verification fields and new password are required.' });
    }
    if (new_password.length < 6) {
      return res.status(400).json({ message: 'New password must be at least 6 characters.' });
    }

    const [rows] = await db.query(
      `SELECT id FROM students
       WHERE UPPER(student_id) = UPPER(?) AND LOWER(email) = LOWER(?) AND mobile_number = ?`,
      [student_id.trim(), email.trim(), mobile_number.trim()]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Student ID, Email, and Mobile Number do not match.' });
    }

    const newHash = await bcrypt.hash(new_password, 10);
    await db.query('UPDATE students SET password_hash = ?, updation_date = NOW() WHERE id = ?', [
      newHash,
      rows[0].id,
    ]);

    res.json({ message: 'Password reset successfully! You can now login.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error while resetting password.' });
  }
});

// ৪. Admin Login
router.post('/admin/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required.' });
    }

    const [rows] = await db.query(
      'SELECT id, username, password_hash FROM admins WHERE LOWER(username) = LOWER(?) LIMIT 1',
      [username.trim()]
    );

    if (rows.length === 0) {
      return res.status(401).json({ message: 'Invalid admin credentials.' });
    }

    const admin = rows[0];
    const isMatch = await bcrypt.compare(password, admin.password_hash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid admin credentials.' });
    }

    const token = signToken({
      id: admin.id,
      username: admin.username,
      role: 'admin',
    });

    res.json({
      token,
      user: { id: admin.id, username: admin.username, role: 'admin' },
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error during admin login.' });
  }
});

// ৫. Session Check (/api/auth/me)
router.get('/me', authenticateToken, async (req, res) => {
  try {
    if (req.user.role === 'admin') {
      const [adminRows] = await db.query('SELECT id, username FROM admins WHERE id = ?', [req.user.id]);
      if (adminRows.length === 0) return res.status(404).json({ message: 'Admin not found.' });
      return res.json({ user: { ...adminRows[0], role: 'admin' } });
    }

    const [studRows] = await db.query(
      'SELECT id, student_id, full_name, email, mobile_number, status FROM students WHERE id = ?',
      [req.user.id]
    );
    if (studRows.length === 0 || !studRows[0].status) {
      return res.status(403).json({ message: 'Account not found or inactive.' });
    }
    return res.json({ user: { ...studRows[0], role: 'user' } });
  } catch (err) {
    res.status(500).json({ message: 'Failed to load session.' });
  }
});

module.exports = router;


