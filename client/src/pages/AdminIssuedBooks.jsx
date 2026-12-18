import React, { useEffect, useState } from 'react';
import { BookPlus, Edit3 } from 'lucide-react';
import { apiRequest } from '../api/client';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { ReturnStatusBadge } from '../components/StatusBadge';

export default function AdminIssuedBooks() {
  const [issuedList, setIssuedList] = useState([]);
  const [books, setBooks] = useState([]);

  const [issueOpen, setIssueOpen] = useState(false);
  const [studentIdInput, setStudentIdInput] = useState('');
  const [studentPreview, setStudentPreview] = useState(null);
  const [studentLookupErr, setStudentLookupErr] = useState('');
  const [selectedBookId, setSelectedBookId] = useState('');
  const [issueError, setIssueError] = useState('');

  const [returnModalOpen, setReturnModalOpen] = useState(false);
  const [activeRecord, setActiveRecord] = useState(null);
  const [returnForm, setReturnForm] = useState({
    return_date: '',
    fine_usd: '0.00',
    return_status: true,
  });
  const [returnError, setReturnError] = useState('');

  const loadData = async () => {
    const [issuedRes, booksRes] = await Promise.all([
      apiRequest('/admin/issued-books'),
      apiRequest('/admin/books'),
    ]);
    setIssuedList(issuedRes);
    setBooks(booksRes);
  };

  useEffect(() => {
    loadData().catch(console.error);
  }, []);

  const handleLookupStudent = async (val) => {
    setStudentIdInput(val);
    setStudentPreview(null);
    setStudentLookupErr('');
    if (val.trim().length < 4) return;
    try {
      const stud = await apiRequest(`/admin/lookup-student/${encodeURIComponent(val.trim())}`);
      setStudentPreview(stud);
    } catch (err) {
      setStudentLookupErr(err.message);
    }
  };

  const handleIssueSubmit = async (e) => {
    e.preventDefault();
    setIssueError('');
    try {
      await apiRequest('/admin/issued-books', {
        method: 'POST',
        body: JSON.stringify({
          student_id: studentIdInput.trim(),
          book_id: Number(selectedBookId),
        }),
      });
      setIssueOpen(false);
      setStudentIdInput('');
      setStudentPreview(null);
      setSelectedBookId('');
      loadData();
    } catch (err) {
      setIssueError(err.message);
    }
  };

  const openReturnModal = (record) => {
    setActiveRecord(record);
    const defaultDate = record.return_date
      ? new Date(record.return_date).toISOString().slice(0, 16)
      : new Date().toISOString().slice(0, 16);
    setReturnForm({
      return_date: defaultDate,
      fine_usd: String(record.fine_usd ?? '0.00'),
      return_status: true,
    });
    setReturnError('');
    setReturnModalOpen(true);
  };

  const handleReturnSubmit = async (e) => {
    e.preventDefault();
    setReturnError('');
    try {
      await apiRequest(`/admin/issued-books/${activeRecord.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          return_date: returnForm.return_date ? new Date(returnForm.return_date).toISOString() : null,
          fine_usd: Number(returnForm.fine_usd),
          return_status: returnForm.return_status,
        }),
      });
      setReturnModalOpen(false);
      loadData();
    } catch (err) {
      setReturnError(err.message);
    }
  };

  const availableBooks = books.filter((b) => !b.is_issued);

  const columns = [
    { key: 'idx', label: '#', render: (_r, i) => i + 1 },
    {
      key: 'student_name',
      label: 'Student',
      render: (r) => (
        <div>
          <span className="font-semibold text-white block">{r.student_name}</span>
          <span className="text-xs font-mono text-emerald-400">{r.student_id}</span>
        </div>
      ),
    },
    { key: 'book_title', label: 'Book Name', render: (r) => <span className="font-medium text-slate-100">{r.book_title}</span> },
    { key: 'isbn', label: 'ISBN', render: (r) => <span className="font-mono text-xs text-indigo-300">{r.isbn}</span> },
    { key: 'issued_date', label: 'Issued Date', render: (r) => new Date(r.issued_date).toLocaleString() },
    {
      key: 'return_date',
      label: 'Return Date',
      render: (r) => (
        <ReturnStatusBadge
          returned={r.return_status}
          dateText={r.return_date ? new Date(r.return_date).toLocaleString() : 'Returned'}
        />
      ),
    },
    { key: 'fine_usd', label: 'Fine (USD)', render: (r) => `$${Number(r.fine_usd).toFixed(2)}` },
    {
      key: 'actions',
      label: 'Action',
      render: (r) => (
        <button
          type="button"
          onClick={() => openReturnModal(r)}
          className="btn btn-xs bg-indigo-600/20 border-indigo-500/40 text-indigo-300 hover:bg-indigo-600 hover:text-white"
        >
          <Edit3 className="w-3 h-3" /> {r.return_status ? 'Edit' : 'Return'}
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1f2937] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Issue &amp; Manage Issued Books</h1>
          <p className="text-sm text-slate-400">Issue available books to active students and record returns/fines</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setIssueError('');
            setIssueOpen(true);
          }}
          className="btn btn-sm bg-emerald-600 hover:bg-emerald-500 border-none text-white"
        >
          <BookPlus className="w-4 h-4" /> Issue New Book
        </button>
      </div>

      <DataTable
        columns={columns}
        data={issuedList}
        searchKeys={['student_id', 'student_name', 'book_title', 'isbn']}
        searchPlaceholder="Search Student ID, book, ISBN..."
      />

      <Modal isOpen={issueOpen} onClose={() => setIssueOpen(false)} title="Issue a Book to Student">
        <form onSubmit={handleIssueSubmit} className="space-y-4">
          {issueError && <div className="p-3 rounded-lg bg-rose-500/15 text-rose-300 text-xs">{issueError}</div>}

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Student ID</label>
            <input
              type="text"
              required
              value={studentIdInput}
              onChange={(e) => handleLookupStudent(e.target.value)}
              placeholder="e.g. SID001"
              className="input input-bordered w-full bg-[#0b1120] border-[#1f2937] text-slate-100"
            />
            {studentPreview && (
              <div className="mt-2 p-2.5 rounded-lg bg-[#0b1120] border border-emerald-500/30 text-xs">
                <span className="text-emerald-400 font-semibold">{studentPreview.full_name}</span> •{' '}
                <span className="text-slate-400">{studentPreview.email}</span> •{' '}
                <span className={studentPreview.status ? 'text-emerald-400' : 'text-rose-400'}>
                  {studentPreview.status ? 'Active' : 'Inactive'}
                </span>
              </div>
            )}
            {studentLookupErr && <p className="mt-1 text-xs text-rose-400">{studentLookupErr}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Select Available Book (by Title / ISBN)
            </label>
            <select
              required
              value={selectedBookId}
              onChange={(e) => setSelectedBookId(e.target.value)}
              className="select select-bordered w-full bg-[#0b1120] border-[#1f2937] text-slate-100"
            >
              <option value="">-- Choose an available book --</option>
              {availableBooks.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.title} (ISBN: {b.isbn})
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setIssueOpen(false)} className="btn btn-sm btn-ghost">
              Cancel
            </button>
            <button type="submit" className="btn btn-sm bg-emerald-600 hover:bg-emerald-500 border-none text-white">
              Issue Book
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={returnModalOpen}
        onClose={() => setReturnModalOpen(false)}
        title="Return / Update Issued Book"
      >
        {activeRecord && (
          <form onSubmit={handleReturnSubmit} className="space-y-4">
            {returnError && <div className="p-3 rounded-lg bg-rose-500/15 text-rose-300 text-xs">{returnError}</div>}

            <div className="p-3 rounded-xl bg-[#0b1120] border border-[#1f2937] text-xs space-y-1">
              <p>
                <span className="text-slate-400">Student:</span>{' '}
                <span className="text-white font-semibold">
                  {activeRecord.student_name} ({activeRecord.student_id})
                </span>
              </p>
              <p>
                <span className="text-slate-400">Book:</span>{' '}
                <span className="text-white font-semibold">{activeRecord.book_title}</span>
              </p>
              <p>
                <span className="text-slate-400">ISBN:</span>{' '}
                <span className="font-mono text-indigo-300">{activeRecord.isbn}</span>
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Return Date &amp; Time</label>
              <input
                type="datetime-local"
                value={returnForm.return_date}
                onChange={(e) => setReturnForm({ ...returnForm, return_date: e.target.value })}
                className="input input-bordered w-full bg-[#0b1120] border-[#1f2937] text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Fine (in USD)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                required
                value={returnForm.fine_usd}
                onChange={(e) => setReturnForm({ ...returnForm, fine_usd: e.target.value })}
                className="input input-bordered w-full bg-[#0b1120] border-[#1f2937] text-slate-100"
              />
            </div>

            <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-200">
              <input
                type="checkbox"
                checked={returnForm.return_status}
                onChange={(e) => setReturnForm({ ...returnForm, return_status: e.target.checked })}
                className="checkbox checkbox-success checkbox-sm"
              />
              Mark Book as Returned (makes book available again)
            </label>

            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setReturnModalOpen(false)} className="btn btn-sm btn-ghost">
                Cancel
              </button>
              <button type="submit" className="btn btn-sm bg-indigo-600 hover:bg-indigo-500 border-none text-white">
                Save Return Details
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}