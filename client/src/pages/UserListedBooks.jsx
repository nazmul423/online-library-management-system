import React, { useEffect, useState } from 'react';
import { apiRequest } from '../api/client';
import DataTable from '../components/DataTable';
import { AvailabilityBadge } from '../components/StatusBadge';

export default function UserListedBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest('/user/books')
      .then(setBooks)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const columns = [
    { key: 'idx', label: '#', render: (_row, idx) => idx + 1 },
    { key: 'title', label: 'Book Name', render: (row) => <span className="font-semibold text-white">{row.title}</span> },
    { key: 'category_name', label: 'Category' },
    { key: 'author_name', label: 'Author' },
    { key: 'isbn', label: 'ISBN', render: (row) => <span className="font-mono text-xs text-indigo-300">{row.isbn}</span> },
    { key: 'price', label: 'Price (USD)', render: (row) => `$${Number(row.price).toFixed(2)}` },
    {
      key: 'is_issued',
      label: 'Availability',
      render: (row) => <AvailabilityBadge isIssued={row.is_issued} />,
    },
  ];

  return (
    <div className="space-y-5">
      <div className="border-b border-[#1f2937] pb-4">
        <h1 className="text-2xl font-bold text-white">Listed Books Catalog</h1>
        <p className="text-sm text-slate-400">Search by title, ISBN, author, or category</p>
      </div>

      {loading ? (
        <div className="py-12 text-center text-slate-400">Loading catalog...</div>
      ) : (
        <DataTable
          columns={columns}
          data={books}
          searchKeys={['title', 'isbn', 'category_name', 'author_name']}
          searchPlaceholder="Search title, author, ISBN..."
        />
      )}
    </div>
  );
}