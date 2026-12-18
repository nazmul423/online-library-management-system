import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { apiRequest } from '../api/client';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { AvailabilityBadge } from '../components/StatusBadge';

export default function AdminBooks() {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', isbn: '', category_id: '', author_id: '', price: '' });
  const [error, setError] = useState('');

  const loadAll = async () => {
    const [b, c, a] = await Promise.all([
      apiRequest('/admin/books'),
      apiRequest('/admin/categories'),
      apiRequest('/admin/authors'),
    ]);
    setBooks(b);
    setCategories(c);
    setAuthors(a);
  };

  useEffect(() => {
    loadAll().catch(console.error);
  }, []);

  const openAdd = () => {
    setEditing(null);
    setForm({
      title: '',
      isbn: '',
      category_id: categories[0]?.id || '',
      author_id: authors[0]?.id || '',
      price: '',
    });
    setError('');
    setModalOpen(true);
  };

  const openEdit = (book) => {
    setEditing(book);
    setForm({
      title: book.title,
      isbn: book.isbn,
      category_id: book.category_id,
      author_id: book.author_id,
      price: book.price,
    });
    setError('');
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editing) {
        await apiRequest(`/admin/books/${editing.id}`, {
          method: 'PUT',
          body: JSON.stringify(form),
        });
      } else {
        await apiRequest('/admin/books', {
          method: 'POST',
          body: JSON.stringify(form),
        });
      }
      setModalOpen(false);
      loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this book?')) return;
    try {
      await apiRequest(`/admin/books/${id}`, { method: 'DELETE' });
      loadAll();
    } catch (err) {
      alert(err.message);
    }
  };

  const columns = [
    { key: 'idx', label: '#', render: (_r, i) => i + 1 },
    { key: 'title', label: 'Book Name', render: (r) => <span className="font-semibold text-white">{r.title}</span> },
    { key: 'category_name', label: 'Category' },
    { key: 'author_name', label: 'Author' },
    { key: 'isbn', label: 'ISBN', render: (r) => <span className="font-mono text-xs text-indigo-300">{r.isbn}</span> },
    { key: 'price', label: 'Price (USD)', render: (r) => `$${Number(r.price).toFixed(2)}` },
    { key: 'is_issued', label: 'Status', render: (r) => <AvailabilityBadge isIssued={r.is_issued} /> },
    {
      key: 'actions',
      label: 'Actions',
      render: (r) => (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openEdit(r)}
            className="btn btn-xs bg-indigo-600/20 border-indigo-500/40 text-indigo-300 hover:bg-indigo-600 hover:text-white"
          >
            <Pencil className="w-3 h-3" /> Edit
          </button>
          <button
            type="button"
            onClick={() => handleDelete(r.id)}
            className="btn btn-xs bg-rose-600/20 border-rose-500/40 text-rose-300 hover:bg-rose-600 hover:text-white"
          >
            <Trash2 className="w-3 h-3" /> Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1f2937] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Manage Books</h1>
          <p className="text-sm text-slate-400">Add, edit, or delete books in the library catalog</p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="btn btn-sm bg-emerald-600 hover:bg-emerald-500 border-none text-white"
        >
          <Plus className="w-4 h-4" /> Add Book
        </button>
      </div>

      <DataTable
        columns={columns}
        data={books}
        searchKeys={['title', 'isbn', 'category_name', 'author_name']}
        searchPlaceholder="Search books, ISBN, author..."
      />

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Book' : 'Add New Book'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {error && <div className="p-3 rounded-lg bg-rose-500/15 text-rose-300 text-xs">{error}</div>}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Book Title</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="input input-bordered w-full bg-[#0b1120] border-[#1f2937] text-slate-100"
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Category</label>
              <select
                required
                value={form.category_id}
                onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                className="select select-bordered w-full bg-[#0b1120] border-[#1f2937] text-slate-100"
              >
                <option value="">Select Category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} {!c.status ? '(Inactive)' : ''}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Author</label>
              <select
                required
                value={form.author_id}
                onChange={(e) => setForm({ ...form, author_id: e.target.value })}
                className="select select-bordered w-full bg-[#0b1120] border-[#1f2937] text-slate-100"
              >
                <option value="">Select Author</option>
                {authors.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">ISBN Number</label>
              <input
                type="text"
                required
                value={form.isbn}
                onChange={(e) => setForm({ ...form, isbn: e.target.value })}
                placeholder="978-0132350884"
                className="input input-bordered w-full bg-[#0b1120] border-[#1f2937] text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Price (USD)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                required
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="input input-bordered w-full bg-[#0b1120] border-[#1f2937] text-slate-100"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="btn btn-sm btn-ghost">
              Cancel
            </button>
            <button type="submit" className="btn btn-sm bg-indigo-600 hover:bg-indigo-500 border-none text-white">
              {editing ? 'Update Book' : 'Add Book'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}