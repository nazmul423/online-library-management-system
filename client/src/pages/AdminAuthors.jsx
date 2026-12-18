import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { apiRequest } from '../api/client';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';

export default function AdminAuthors() {
  const [authors, setAuthors] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const load = async () => {
    const data = await apiRequest('/admin/authors');
    setAuthors(data);
  };

  useEffect(() => {
    load().catch(console.error);
  }, []);

  const openAdd = () => {
    setEditing(null);
    setName('');
    setError('');
    setModalOpen(true);
  };

  const openEdit = (author) => {
    setEditing(author);
    setName(author.name);
    setError('');
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editing) {
        await apiRequest(`/admin/authors/${editing.id}`, {
          method: 'PUT',
          body: JSON.stringify({ name }),
        });
      } else {
        await apiRequest('/admin/authors', {
          method: 'POST',
          body: JSON.stringify({ name }),
        });
      }
      setModalOpen(false);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this author?')) return;
    try {
      await apiRequest(`/admin/authors/${id}`, { method: 'DELETE' });
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const columns = [
    { key: 'idx', label: '#', render: (_r, i) => i + 1 },
    { key: 'name', label: 'Author Name', render: (r) => <span className="font-semibold text-white">{r.name}</span> },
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
          <h1 className="text-2xl font-bold text-white">Manage Authors</h1>
          <p className="text-sm text-slate-400">Add, edit, or remove book authors</p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="btn btn-sm bg-emerald-600 hover:bg-emerald-500 border-none text-white"
        >
          <Plus className="w-4 h-4" /> Add Author
        </button>
      </div>

      <DataTable
        columns={columns}
        data={authors}
        searchKeys={['name']}
        searchPlaceholder="Search authors..."
      />

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Author' : 'Add Author'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {error && <div className="p-3 rounded-lg bg-rose-500/15 text-rose-300 text-xs">{error}</div>}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Author Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Robert C. Martin"
              className="input input-bordered w-full bg-[#0b1120] border-[#1f2937] text-slate-100"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="btn btn-sm btn-ghost">
              Cancel
            </button>
            <button type="submit" className="btn btn-sm bg-indigo-600 hover:bg-indigo-500 border-none text-white">
              {editing ? 'Update' : 'Add'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}