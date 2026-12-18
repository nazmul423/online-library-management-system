import React, { useEffect, useState } from 'react';
import { apiRequest } from '../api/client';
import DataTable from '../components/DataTable';
import { ReturnStatusBadge } from '../components/StatusBadge';

export default function UserIssuedBooks() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest('/user/issued-books')
      .then(setRecords)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const formatDate = (val) => (val ? new Date(val).toLocaleString() : '-');

  const columns = [
    { key: 'idx', label: '#', render: (_row, idx) => idx + 1 },
    { key: 'book_name', label: 'Book Name', render: (row) => <span className="font-semibold text-white">{row.book_name}</span> },
    { key: 'isbn', label: 'ISBN', render: (row) => <span className="font-mono text-xs text-indigo-300">{row.isbn}</span> },
    { key: 'issued_date', label: 'Issued Date', render: (row) => formatDate(row.issued_date) },
    {
      key: 'return_date',
      label: 'Return Date',
      render: (row) => (
        <ReturnStatusBadge
          returned={row.return_status}
          dateText={row.return_date ? new Date(row.return_date).toLocaleString() : 'Returned'}
        />
      ),
    },
    {
      key: 'fine_usd',
      label: 'Fine (USD)',
      render: (row) => (
        <span className={Number(row.fine_usd) > 0 ? 'text-rose-400 font-semibold' : 'text-slate-300'}>
          ${Number(row.fine_usd).toFixed(2)}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="border-b border-[#1f2937] pb-4">
        <h1 className="text-2xl font-bold text-white">My Issued Books</h1>
        <p className="text-sm text-slate-400">Track issued dates, return status, and any applicable fines</p>
      </div>

      {loading ? (
        <div className="py-12 text-center text-slate-400">Loading issued books...</div>
      ) : (
        <DataTable
          columns={columns}
          data={records}
          searchKeys={['book_name', 'isbn']}
          searchPlaceholder="Search by book name or ISBN..."
        />
      )}
    </div>
  );
}