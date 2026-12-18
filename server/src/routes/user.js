const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../db');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// এই ফাইলের সব রুট শুধু লগইন করা Student ('user') ব্যবহার করতে পারবে
router.use(authenticateToken, requireRole('user'));

// ১. Student Dashboard-এর সংখ্যাগুলো
router.get('/dashboard', async (req, res) => {
  try {
    const studentId = req.user.student_id;

    const [[booksCount], [issuedCount], [notReturnedCount]] = await Promise.all([
      db.query('SELECT COUNT(*) AS count FROM books'),
      db.query('SELECT COUNT(*) AS count FROM issued_books WHERE student_id = ?', [studentId]),
      db.query(
        'SELECT COUNT(*) AS count FROM issued_books WHERE student_id = ? AND return_status = 0',
        [studentId]
      ),
    ]);

    res.json({
      totalListedBooks: Number(booksCount[0].count),
      totalIssuedByUser: Number(issuedCount[0].count),
      notReturnedCount: Number(notReturnedCount[0].count),
    });
  } catch (err) {
    console.error('User dashboard error:', err);
    res.status(500).json({ message: 'Failed to load user dashboard stats.' });
  }
});

// ২. Listed Books Catalog (Categories ও Authors JOIN করে)
router.get('/books', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT b.id, b.title, b.isbn, b.price, b.is_issued,
              c.name AS category_name, c.status AS category_status,
              a.name AS author_name
       FROM books b
       JOIN categories c ON b.category_id = c.id
       JOIN authors a ON b.author_id = a.id
       ORDER BY b.id DESC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch listed books.' });
  }
});

// ৩. Student-এর নিজের Issued Books
router.get('/issued-books', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT ib.id, b.title AS book_name, b.isbn,
              ib.issued_date, ib.return_date, ib.fine_usd, ib.return_status
       FROM issued_books ib
       JOIN books b ON ib.book_id = b.id
       WHERE ib.student_id = ?
       ORDER BY ib.issued_date DESC`,
      [req.user.student_id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch issued books.' });
  }
});

// ৪. My Profile দেখা
router.get('/profile', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT id, student_id, full_name, email, mobile_number, status, reg_date, updation_date
       FROM students
       WHERE id = ?`,
      [req.user.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Student profile not found.' });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch profile.' });
  }
});

// ৫. My Profile আপডেট করা
router.put('/profile', async (req, res) => {
  try {
    const { full_name, mobile_number, email } = req.body;
    if (!full_name || !mobile_number || !email) {
      return res.status(400).json({ message: 'Full Name, Mobile Number, and Email are required.' });
    }

    const [dup] = await db.query(
      'SELECT id FROM students WHERE LOWER(email) = LOWER(?) AND id <> ?',
      [email.trim(), req.user.id]
    );
    if (dup.length > 0) {
      return res.status(409).json({ message: 'That email is already registered to another student.' });
    }

    await db.query(
      `UPDATE students
       SET full_name = ?, mobile_number = ?, email = ?, updation_date = NOW()
       WHERE id = ?`,
      [full_name.trim(), mobile_number.trim(), email.trim().toLowerCase(), req.user.id]
    );

    const [updatedRows] = await db.query(
      `SELECT id, student_id, full_name, email, mobile_number, status, reg_date, updation_date
       FROM students WHERE id = ?`,
      [req.user.id]
    );

    res.json({
      message: 'Profile updated successfully.',
      profile: updatedRows[0],
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update profile.' });
  }
});

// ৬. Student Change Password
router.put('/change-password', async (req, res) => {
  try {
    const { current_password, new_password } = req.body;
    if (!current_password || !new_password) {
      return res.status(400).json({ message: 'Current password and new password are required.' });
    }
    if (new_password.length < 6) {
      return res.status(400).json({ message: 'New password must be at least 6 characters.' });
    }

    const [rows] = await db.query('SELECT password_hash FROM students WHERE id = ?', [req.user.id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Student not found.' });
    }

    const isMatch = await bcrypt.compare(current_password, rows[0].password_hash);
    if (!isMatch) {
      return res.status(400).json({ message: 'Current password is incorrect.' });
    }

    const newHash = await bcrypt.hash(new_password, 10);
    await db.query(
      'UPDATE students SET password_hash = ?, updation_date = NOW() WHERE id = ?',
      [newHash, req.user.id]
    );

    res.json({ message: 'Password changed successfully.' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to change password.' });
  }
});

module.exports = router;