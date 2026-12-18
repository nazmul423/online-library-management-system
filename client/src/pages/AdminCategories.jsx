import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { apiRequest } from '../api/client';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { ActiveBadge } from '../components/StatusBadge';

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', status: true });
  const [error, setError] = useState('');

  const load = async () => {
    const data = await apiRequest('/admin/categories');
    setCategories(data);
  };

  useEffect(() => {
    load().catch(console.error);
  }, []);

  const openAdd = () => {
    setEditing(null);
    setForm({ name: '', status: true });
    setError('');
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditing(cat);
    setForm({ name: cat.name, status: Boolean(cat.status) });
    setError('');
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editing) {
        await apiRequest(`/admin/categories/${editing.id}`, {
          method: 'PUT',
          body: JSON.stringify(form),
        });
      } else {
        await apiRequest('/admin/categories', {
          method: 'POST',
          body: JSON.stringify(form),
        });
      }
      setModalOpen(false);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this category?')) return;
    try {
      await apiRequest(`/admin/categories/${id}`, { method: 'DELETE' });
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const columns = [
    { key: 'idx', label: '#', render: (_r, i) => i + 1 },
    { key: 'name', label: 'Category', render: (r) => <span className="font-semibold text-white">{r.name}</span> },
    { key: 'status', label: 'Status', render: (r) => <ActiveBadge active={r.status} /> },
    { key: 'created_at', label: 'Creation Date', render: (r) => new Date(r.created_at).toLocaleDateString() },
    { key: 'updated_at', label: 'Updation Date', render: (r) => new Date(r.updated_at).toLocaleDateString() },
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
          <h1 className="text-2xl font-bold text-white">Manage Categories</h1>
          <p className="text-sm text-slate-400">Create, edit, or deactivate book categories</p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="btn btn-sm bg-emerald-600 hover:bg-emerald-500 border-none text-white"
        >
          <Plus className="w-4 h-4" /> Add Category
        </button>
      </div>

      <DataTable
        columns={columns}
        data={categories}
        searchKeys={['name']}
        searchPlaceholder="Search categories..."
      />

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Category' : 'Add New Category'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {error && <div className="p-3 rounded-lg bg-rose-500/15 text-rose-300 text-xs">{error}</div>}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Category Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Data Science"
              className="input input-bordered w-full bg-[#0b1120] border-[#1f2937] text-slate-100"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">Status</label>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer text-sm">
                <input
                  type="radio"
                  name="cat_status"
                  checked={form.status === true}
                  onChange={() => setForm({ ...form, status: true })}
                  className="radio radio-success radio-sm"
                />
                Active
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-sm">
                <input
                  type="radio"
                  name="cat_status"
                  checked={form.status === false}
                  onChange={() => setForm({ ...form, status: false })}
                  className="radio radio-error radio-sm"
                />
                Inactive
              </label>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="btn btn-sm btn-ghost">
              Cancel
            </button>
            <button type="submit" className="btn btn-sm bg-indigo-600 hover:bg-indigo-500 border-none text-white">
              {editing ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}