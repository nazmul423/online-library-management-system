import React, { useMemo, useState, useEffect } from 'react';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';

export default function DataTable({
  columns,
  data = [],
  searchPlaceholder = 'Search records...',
  searchKeys = [],
  emptyMessage = 'No matching records found.',
  initialPageSize = 10,
  toolbarExtra = null,
}) {
  const [search, setSearch] = useState('');
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredData = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return data;

    return data.filter((row) => {
      if (searchKeys.length === 0) {
        return Object.values(row).some((val) =>
          String(val ?? '').toLowerCase().includes(q)
        );
      }
      return searchKeys.some((key) =>
        String(row[key] ?? '').toLowerCase().includes(q)
      );
    });
  }, [data, search, searchKeys]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));

  useEffect(() => {
    setCurrentPage(1);
  }, [search, pageSize, data.length]);

  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedRows = filteredData.slice(startIndex, startIndex + pageSize);

  return (
    <div className="bg-[#111827] border border-[#1f2937] rounded-xl shadow-lg overflow-hidden">
      <div className="p-4 border-b border-[#1f2937] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm text-slate-300">
          <span>Show</span>
          <select
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            className="select select-sm bg-[#0b1120] border-[#1f2937] text-slate-100 focus:border-indigo-500"
          >
            {[5, 10, 25, 50].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          <span>entries</span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {toolbarExtra}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={searchPlaceholder}
              className="input input-sm w-full pl-9 bg-[#0b1120] border-[#1f2937] text-slate-100 placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead>
            <tr className="bg-[#0b1120]/80 border-b border-[#1f2937] text-slate-300 text-xs uppercase tracking-wider">
              {columns.map((col) => (
                <th key={col.key} className="py-3.5 px-4 font-semibold">
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1f2937]/70 text-sm">
            {paginatedRows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="text-center py-10 text-slate-400">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              paginatedRows.map((row, idx) => (
                <tr key={row.id ?? idx} className="hover:bg-[#1f2937]/40 transition-colors">
                  {columns.map((col) => (
                    <td key={col.key} className="py-3 px-4 text-slate-200">
                      {col.render ? col.render(row, startIndex + idx) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="px-4 py-3 border-t border-[#1f2937] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
        <div>
          Showing{' '}
          <span className="text-slate-200 font-medium">
            {filteredData.length === 0 ? 0 : startIndex + 1}
          </span>{' '}
          to{' '}
          <span className="text-slate-200 font-medium">
            {Math.min(startIndex + pageSize, filteredData.length)}
          </span>{' '}
          of <span className="text-slate-200 font-medium">{filteredData.length}</span> entries
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="btn btn-xs bg-[#0b1120] border-[#1f2937] text-slate-200 hover:bg-[#1f2937] disabled:opacity-40"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Previous
          </button>
          <span className="px-2 text-slate-300 font-medium">
            Page {safePage} of {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            className="btn btn-xs bg-[#0b1120] border-[#1f2937] text-slate-200 hover:bg-[#1f2937] disabled:opacity-40"
          >
            Next
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}