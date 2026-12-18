import React, { useEffect, useState } from 'react';
import { Eye, Power } from 'lucide-react';
import { apiRequest } from '../api/client';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { ActiveBadge, ReturnStatusBadge } from '../components/StatusBadge';

export default function AdminStudents() {
  const [students, setStudents] = useState([]);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [detailsData, setDetailsData] = useState(null);

  const load = async () => {
    const data = await apiRequest('/admin/students');
    setStudents(data);
  };

  useEffect(() => {
    load().catch(console.error);
  }, []);

  const toggleStatus = async (student) => {
    try {
      await apiRequest(`/admin/students/${student.id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: !student.status }),
      });
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const openDetails = async (student) => {
    try {
      const data = await apiRequest(`/admin/students/${student.id}/details`);
      setDetailsData(data);
      setDetailsOpen(true);
    } catch (err) {
      alert(err.message);
    }
  };

  const columns = [
    { key: 'idx', label: '#', render: (_r, i) => i + 1 },
    {
      key: 'student_id',
      label: 'Student ID',
      render: (r) => <span className="font-mono font-bold text-emerald-400">{r.student_id}</span>,
    },
    { key: 'full_name', label: 'Student Name', render: (r) => <span className="font-semibold text-white">{r.full_name}</span> },
    { key: 'email', label: 'Email ID' },
    { key: 'mobile_number', label: 'Mobile Number' },
    { key: 'reg_date', label: 'Reg Date', render: (r) => new Date(r.reg_date).toLocaleDateString() },
    { key: 'status', label: 'Status', render: (r) => <ActiveBadge active={r.status} /> },
    {
      key: 'actions',
      label: 'Actions',
      render: (r) => (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleStatus(r)}
            className={`btn btn-xs ${
              r.status
                ? 'bg-rose-600/20 border-rose-500/40 text-rose-300 hover:bg-rose-600 hover:text-white'
                : 'bg-emerald-600/20 border-emerald-500/40 text-emerald-300 hover:bg-emerald-600 hover:text-white'
            }`}
          >
            <Power className="w-3 h-3" /> {r.status ? 'Inactive' : 'Activate'}
          </button>
          <button
            type="button"
            onClick={() => openDetails(r)}
            className="btn btn-xs bg-indigo-600/20 border-indigo-500/40 text-indigo-300 hover:bg-indigo-600 hover:text-white"
          >
            <Eye className="w-3 h-3" /> Details
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="border-b border-[#1f2937] pb-4">
        <h1 className="text-2xl font-bold text-white">Manage Registered Students</h1>
        <p className="text-sm text-slate-400">Search by Student ID, toggle Active/Inactive status, and inspect borrowing history</p>
      </div>

      <DataTable
        columns={columns}
        data={students}
        searchKeys={['student_id', 'full_name', 'email', 'mobile_number']}
        searchPlaceholder="Search Student ID (e.g. SID001), name, email..."
      />

      <Modal
        isOpen={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        title="Student Profile & Borrowing History"
        maxWidth="max-w-3xl"
      >
        {detailsData && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-[#0b1120] border border-[#1f2937] text-xs">
              <div>
                <span className="text-slate-400">Student ID</span>
                <p className="font-mono font-bold text-emerald-400 text-sm">{detailsData.student.student_id}</p>
              </div>
              <div>
                <span className="text-slate-400">Full Name</span>
                <p className="font-semibold text-white text-sm">{detailsData.student.full_name}</p>
              </div>
              <div>
                <span className="text-slate-400">Status</span>
                <div className="mt-0.5"><ActiveBadge active={detailsData.student.status} /></div>
              </div>
              <div>
                <span className="text-slate-400">Email</span>
                <p className="text-slate-200">{detailsData.student.email}</p>
              </div>
              <div>
                <span className="text-slate-400">Mobile</span>
                <p className="text-slate-200">{detailsData.student.mobile_number}</p>
              </div>
              <div>
                <span className="text-slate-400">Registered On</span>
                <p className="text-slate-200">{new Date(detailsData.student.reg_date).toLocaleDateString()}</p>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white mb-2">Issued Books History</h4>
              <div className="overflow-x-auto border border-[#1f2937] rounded-xl">
                <table className="table table-sm w-full">
                  <thead>
                    <tr className="bg-[#0b1120] text-slate-300 text-xs">
                      <th>Book</th>
                      <th>ISBN</th>
                      <th>Issued Date</th>
                      <th>Return Date</th>
                      <th>Fine</th>
                    </tr>
                  </thead>
                  <tbody>
                    {detailsData.history.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="text-center py-6 text-slate-400 text-xs">
                          No books issued to this student yet.
                        </td>
                      </tr>
                    ) : (
                      detailsData.history.map((h) => (
                        <tr key={h.id} className="border-t border-[#1f2937] text-xs">
                          <td className="font-medium text-white">{h.book_title}</td>
                          <td className="font-mono text-indigo-300">{h.isbn}</td>
                          <td>{new Date(h.issued_date).toLocaleDateString()}</td>
                          <td>
                            <ReturnStatusBadge
                              returned={h.return_status}
                              dateText={h.return_date ? new Date(h.return_date).toLocaleDateString() : 'Returned'}
                            />
                          </td>
                          <td>${Number(h.fine_usd).toFixed(2)}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}