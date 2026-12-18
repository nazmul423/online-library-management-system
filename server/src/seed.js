
const bcrypt = require('bcryptjs');
const db = require('./db');

async function seed() {
  const conn = await db.pool.getConnection();
  try {
    await conn.beginTransaction();

    await conn.query('SET FOREIGN_KEY_CHECKS = 0');
    await conn.query('TRUNCATE TABLE issued_books');
    await conn.query('TRUNCATE TABLE books');
    await conn.query('TRUNCATE TABLE authors');
    await conn.query('TRUNCATE TABLE categories');
    await conn.query('TRUNCATE TABLE students');
    await conn.query('TRUNCATE TABLE admins');
    await conn.query('SET FOREIGN_KEY_CHECKS = 1');

    const adminHash = await bcrypt.hash('Admin@123', 10);
    const studentHash = await bcrypt.hash('Student@123', 10);

    await conn.query('INSERT INTO admins (username, password_hash) VALUES (?, ?)', ['admin', adminHash]);

    const students = [
      ['SID001', 'Anuj Kumar', 'anuj.kumar@library.edu', '9876543210', 1],
      ['SID002', 'Nadia Rahman', 'nadia.rahman@library.edu', '9876543211', 1],
      ['SID003', 'Tariq Hasan', 'tariq.hasan@library.edu', '9876543212', 1],
      ['SID004', 'Priya Sharma', 'priya.sharma@library.edu', '9876543213', 1],
      ['SID005', 'Daniel Brooks', 'daniel.brooks@library.edu', '9876543214', 0],
      ['SID006', 'Farhana Akter', 'farhana.akter@library.edu', '9876543215', 1],
    ];

    for (const [sid, name, email, mobile, status] of students) {
      await conn.query(
        'INSERT INTO students (student_id, full_name, email, mobile_number, password_hash, status) VALUES (?, ?, ?, ?, ?, ?)',
        [sid, name, email, mobile, studentHash, status]
      );
    }

    const categories = ['Romantic', 'Technology', 'Science', 'Management', 'General', 'Programming'];
    for (const cat of categories) {
      await conn.query('INSERT INTO categories (name, status) VALUES (?, 1)', [cat]);
    }

    const authors = ['Robert C. Martin', 'Martin Kleppmann', 'Nicholas Sparks', 'Stephen Hawking'];
    for (const author of authors) {
      await conn.query('INSERT INTO authors (name) VALUES (?)', [author]);
    }

    await conn.query(`
      INSERT INTO books (title, isbn, category_id, author_id, price, is_issued) VALUES
      ('Clean Code', '978-0132350884', (SELECT id FROM categories WHERE name='Programming'), (SELECT id FROM authors WHERE name='Robert C. Martin'), 42.50, 1),
      ('Designing Data-Intensive Applications', '978-1449373320', (SELECT id FROM categories WHERE name='Technology'), (SELECT id FROM authors WHERE name='Martin Kleppmann'), 49.99, 1),
      ('The Notebook', '978-0446605236', (SELECT id FROM categories WHERE name='Romantic'), (SELECT id FROM authors WHERE name='Nicholas Sparks'), 16.00, 0),
      ('A Brief History of Time', '978-0553380163', (SELECT id FROM categories WHERE name='Science'), (SELECT id FROM authors WHERE name='Stephen Hawking'), 18.95, 0)
    `);

    await conn.query(`
      INSERT INTO issued_books (book_id, student_id, issued_date, return_date, fine_usd, return_status) VALUES
      ((SELECT id FROM books WHERE isbn='978-0132350884'), 'SID001', DATE_SUB(NOW(), INTERVAL 10 DAY), NULL, 0.00, 0),
      ((SELECT id FROM books WHERE isbn='978-1449373320'), 'SID002', DATE_SUB(NOW(), INTERVAL 7 DAY), NULL, 0.00, 0)
    `);

    await conn.commit();
    console.log('✅ Seed Done! Data MySQL-এ চলে গেছে!');
  } catch (err) {
    await conn.rollback();
    console.error('❌ Error:', err.message);
  } finally {
    conn.release();
    process.exit(0);
  }
}

seed();