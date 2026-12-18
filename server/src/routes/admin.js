const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../db');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// এই ফাইলের সব রুট শুধু Admin ব্যবহার করতে পারবে
router.use(authenticateToken, requireRole('admin'));

// ১. Admin Dashboard Live Stats
router.get('/dashboard', async (req, res) => {
  try {
    const [[booksRes], [notRetRes], [studentsRes], [authorsRes], [catsRes]] = await Promise.all([
      db.query('SELECT COUNT(*) AS count FROM books'),
      db.query('SELECT COUNT(*) AS count FROM issued_books WHERE return_status = 0'),
      db.query('SELECT COUNT(*) AS count FROM students'),
      db.query('SELECT COUNT(*) AS count FROM authors'),
      db.query('SELECT COUNT(*) AS count FROM categories'),
    ]);

    res.json({
      booksListed: Number(booksRes[0].count),
      booksNotReturned: Number(notRetRes[0].count),
      registeredUsers: Number(studentsRes[0].count),
      authorsListed: Number(authorsRes[0].count),
      listedCategories: Number(catsRes[0].count),
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to load admin dashboard.' });
  }
});

// ======================== CATEGORIES CRUD ========================
router.get('/categories', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM categories ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch categories.' });
  }
});

router.post('/categories', async (req, res) => {
  try {
    const { name, status = true } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ message: 'Category name is required.' });
    }
    const [result] = await db.query(
      'INSERT INTO categories (name, status) VALUES (?, ?)',
      [name.trim(), status ? 1 : 0]
    );
    const [rows] = await db.query('SELECT * FROM categories WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Category name already exists.' });
    }
    res.status(500).json({ message: 'Failed to create category.' });
  }
});

router.put('/categories/:id', async (req, res) => {
  try {
    const { name, status } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ message: 'Category name is required.' });
    }
    const [result] = await db.query(
      'UPDATE categories SET name = ?, status = ?, updated_at = NOW() WHERE id = ?',
      [name.trim(), status ? 1 : 0, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Category not found.' });
    }
    const [rows] = await db.query('SELECT * FROM categories WHERE id = ?', [req.params.id]);
    res.json(rows[0]);
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Category name already exists.' });
    }
    res.status(500).json({ message: 'Failed to update category.' });
  }
});

router.delete('/categories/:id', async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM categories WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Category not found.' });
    }
    res.json({ message: 'Category deleted successfully.' });
  } catch (err) {
    if (err.code === 'ER_ROW_IS_REFERENCED_2') {
      return res.status(400).json({ message: 'Cannot delete category: books are currently linked to it.' });
    }
    res.status(500).json({ message: 'Failed to delete category.' });
  }
});

// ======================== AUTHORS CRUD ========================
router.get('/authors', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM authors ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch authors.' });
  }
});

router.post('/authors', async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ message: 'Author name is required.' });
    }
    const [result] = await db.query('INSERT INTO authors (name) VALUES (?)', [name.trim()]);
    const [rows] = await db.query('SELECT * FROM authors WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Author already exists.' });
    }
    res.status(500).json({ message: 'Failed to add author.' });
  }
});

router.put('/authors/:id', async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ message: 'Author name is required.' });
    }
    const [result] = await db.query(
      'UPDATE authors SET name = ?, updated_at = NOW() WHERE id = ?',
      [name.trim(), req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Author not found.' });
    }
    const [rows] = await db.query('SELECT * FROM authors WHERE id = ?', [req.params.id]);
    res.json(rows[0]);
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Author name already exists.' });
    }
    res.status(500).json({ message: 'Failed to update author.' });
  }
});

router.delete('/authors/:id', async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM authors WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Author not found.' });
    }
    res.json({ message: 'Author deleted successfully.' });
  } catch (err) {
    if (err.code === 'ER_ROW_IS_REFERENCED_2') {
      return res.status(400).json({ message: 'Cannot delete author: books are linked to this author.' });
    }
    res.status(500).json({ message: 'Failed to delete author.' });
  }
});

// ======================== BOOKS CRUD ========================
router.get('/books', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT b.*, c.name AS category_name, a.name AS author_name
       FROM books b
       JOIN categories c ON b.category_id = c.id
       JOIN authors a ON b.author_id = a.id
       ORDER BY b.id DESC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch books.' });
  }
});

router.post('/books', async (req, res) => {
  try {
    const { title, isbn, category_id, author_id, price } = req.body;
    if (!title || !isbn || !category_id || !author_id || price === undefined) {
      return res.status(400).json({ message: 'All book fields are required.' });
    }
    const parsedPrice = Number(price);
    if (Number.isNaN(parsedPrice) || parsedPrice < 0) {
      return res.status(400).json({ message: 'Price must be a valid non-negative number.' });
    }

    const [result] = await db.query(
      `INSERT INTO books (title, isbn, category_id, author_id, price)
       VALUES (?, ?, ?, ?, ?)`,
      [title.trim(), isbn.trim(), Number(category_id), Number(author_id), parsedPrice]
    );
    const [rows] = await db.query('SELECT * FROM books WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'A book with this ISBN already exists.' });
    }
    res.status(500).json({ message: 'Failed to add book.' });
  }
});

router.put('/books/:id', async (req, res) => {
  try {
    const { title, isbn, category_id, author_id, price } = req.body;
    if (!title || !isbn || !category_id || !author_id || price === undefined) {
      return res.status(400).json({ message: 'All book fields are required.' });
    }
    const parsedPrice = Number(price);
    if (Number.isNaN(parsedPrice) || parsedPrice < 0) {
      return res.status(400).json({ message: 'Price must be a valid non-negative number.' });
    }

    const [result] = await db.query(
      `UPDATE books
       SET title = ?, isbn = ?, category_id = ?, author_id = ?, price = ?, updated_at = NOW()
       WHERE id = ?`,
      [title.trim(), isbn.trim(), Number(category_id), Number(author_id), parsedPrice, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Book not found.' });
    }
    const [rows] = await db.query('SELECT * FROM books WHERE id = ?', [req.params.id]);
    res.json(rows[0]);
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'A book with this ISBN already exists.' });
    }
    res.status(500).json({ message: 'Failed to update book.' });
  }
});

router.delete('/books/:id', async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM books WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Book not found.' });
    }
    res.json({ message: 'Book deleted successfully.' });
  } catch (err) {
    if (err.code === 'ER_ROW_IS_REFERENCED_2') {
      return res.status(400).json({ message: 'Cannot delete book: it has issue/return history.' });
    }
    res.status(500).json({ message: 'Failed to delete book.' });
  }
});

// ======================== ISSUE & RETURN BOOKS ========================
router.get('/issued-books', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT ib.id, ib.book_id, ib.student_id, ib.issued_date, ib.return_date,
              ib.fine_usd, ib.return_status,
              b.title AS book_title, b.isbn,
              s.full_name AS student_name
       FROM issued_books ib
       JOIN books b ON ib.book_id = b.id
       JOIN students s ON ib.student_id = s.student_id
       ORDER BY ib.id DESC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch issued books.' });
  }
});

router.get('/lookup-student/:studentId', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT student_id, full_name, email, status FROM students WHERE UPPER(student_id) = UPPER(?)',
      [req.params.studentId.trim()]
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Student ID not found.' });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Lookup failed.' });
  }
});

// নতুন বই Issue করা (MySQL Transaction)
router.post('/issued-books', async (req, res) => {
  const conn = await db.pool.getConnection();
  try {
    const { student_id, book_id, isbn } = req.body;
    if (!student_id || (!book_id && !isbn)) {
      return res.status(400).json({ message: 'Student ID and Book (or ISBN) are required.' });
    }

    await conn.beginTransaction();

    const [studRows] = await conn.query(
      'SELECT student_id, full_name, status FROM students WHERE UPPER(student_id) = UPPER(?)',
      [student_id.trim()]
    );
    if (studRows.length === 0) {
      await conn.rollback();
      return res.status(404).json({ message: 'Student ID not found.' });
    }
    if (!studRows[0].status) {
      await conn.rollback();
      return res.status(400).json({ message: 'Cannot issue book: Student account is Inactive.' });
    }

    const [bookRows] = book_id
      ? await conn.query('SELECT id, title, is_issued FROM books WHERE id = ? FOR UPDATE', [Number(book_id)])
      : await conn.query('SELECT id, title, is_issued FROM books WHERE LOWER(isbn) = LOWER(?) FOR UPDATE', [isbn.trim()]);

    if (bookRows.length === 0) {
      await conn.rollback();
      return res.status(404).json({ message: 'Book not found.' });
    }
    if (bookRows[0].is_issued) {
      await conn.rollback();
      return res.status(400).json({ message: 'This book is currently issued and not returned yet.' });
    }

    const [insertRes] = await conn.query(
      `INSERT INTO issued_books (book_id, student_id, issued_date, fine_usd, return_status)
       VALUES (?, ?, NOW(), 0.00, 0)`,
      [bookRows[0].id, studRows[0].student_id]
    );

    await conn.query('UPDATE books SET is_issued = 1, updated_at = NOW() WHERE id = ?', [
      bookRows[0].id,
    ]);

    const [createdRows] = await conn.query('SELECT * FROM issued_books WHERE id = ?', [insertRes.insertId]);
    await conn.commit();

    res.status(201).json(createdRows[0]);
  } catch (err) {
    await conn.rollback();
    console.error('Issue book error:', err);
    res.status(500).json({ message: 'Failed to issue book.' });
  } finally {
    conn.release();
  }
});

// বই Return নেওয়া ও Fine আপডেট করা
router.put('/issued-books/:id', async (req, res) => {
  const conn = await db.pool.getConnection();
  try {
    const { return_date, fine_usd = 0, return_status = true } = req.body;
    const parsedFine = Number(fine_usd);
    if (Number.isNaN(parsedFine) || parsedFine < 0) {
      return res.status(400).json({ message: 'Fine must be a valid non-negative USD amount.' });
    }

    await conn.beginTransaction();

    const [existing] = await conn.query('SELECT * FROM issued_books WHERE id = ? FOR UPDATE', [
      req.params.id,
    ]);
    if (existing.length === 0) {
      await conn.rollback();
      return res.status(404).json({ message: 'Issued book record not found.' });
    }

    const markReturned = Boolean(return_status);
    const effectiveReturnDate = markReturned ? (return_date ? new Date(return_date) : new Date()) : null;

    await conn.query(
      `UPDATE issued_books
       SET return_date = ?, fine_usd = ?, return_status = ?
       WHERE id = ?`,
      [effectiveReturnDate, parsedFine, markReturned ? 1 : 0, req.params.id]
    );

    await conn.query('UPDATE books SET is_issued = ?, updated_at = NOW() WHERE id = ?', [
      markReturned ? 0 : 1,
      existing[0].book_id,
    ]);

    const [updatedRows] = await conn.query('SELECT * FROM issued_books WHERE id = ?', [req.params.id]);
    await conn.commit();

    res.json(updatedRows[0]);
  } catch (err) {
    await conn.rollback();
    console.error('Return book error:', err);
    res.status(500).json({ message: 'Failed to update issued book record.' });
  } finally {
    conn.release();
  }
});

// ======================== REGISTERED STUDENTS ========================
router.get('/students', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT id, student_id, full_name, email, mobile_number, status, reg_date, updation_date
       FROM students
       ORDER BY id DESC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch registered students.' });
  }
});

router.patch('/students/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const [result] = await db.query(
      'UPDATE students SET status = ?, updation_date = NOW() WHERE id = ?',
      [status ? 1 : 0, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Student not found.' });
    }
    const [rows] = await db.query(
      'SELECT id, student_id, full_name, email, mobile_number, status, reg_date, updation_date FROM students WHERE id = ?',
      [req.params.id]
    );
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update student status.' });
  }
});

router.get('/students/:id/details', async (req, res) => {
  try {
    const [studRows] = await db.query(
      `SELECT id, student_id, full_name, email, mobile_number, status, reg_date, updation_date
       FROM students
       WHERE id = ?`,
      [req.params.id]
    );
    if (studRows.length === 0) {
      return res.status(404).json({ message: 'Student not found.' });
    }

    const student = studRows[0];
    const [historyRows] = await db.query(
      `SELECT ib.id, b.title AS book_title, b.isbn, ib.issued_date, ib.return_date, ib.fine_usd, ib.return_status
       FROM issued_books ib
       JOIN books b ON ib.book_id = b.id
       WHERE ib.student_id = ?
       ORDER BY ib.issued_date DESC`,
      [student.student_id]
    );

    res.json({
      student,
      history: historyRows,
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch student details.' });
  }
});

// ======================== ADMIN CHANGE PASSWORD ========================
router.put('/change-password', async (req, res) => {
  try {
    const { current_password, new_password } = req.body;
    if (!current_password || !new_password) {
      return res.status(400).json({ message: 'Current password and new password are required.' });
    }
    if (new_password.length < 6) {
      return res.status(400).json({ message: 'New password must be at least 6 characters.' });
    }

    const [adminRows] = await db.query('SELECT password_hash FROM admins WHERE id = ?', [req.user.id]);
    if (adminRows.length === 0) {
      return res.status(404).json({ message: 'Admin not found.' });
    }

    const isMatch = await bcrypt.compare(current_password, adminRows[0].password_hash);
    if (!isMatch) {
      return res.status(400).json({ message: 'Current password is incorrect.' });
    }

    const newHash = await bcrypt.hash(new_password, 10);
    await db.query('UPDATE admins SET password_hash = ?, updated_at = NOW() WHERE id = ?', [
      newHash,
      req.user.id,
    ]);

    res.json({ message: 'Admin password updated successfully.' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update admin password.' });
  }
});

module.exports = router;