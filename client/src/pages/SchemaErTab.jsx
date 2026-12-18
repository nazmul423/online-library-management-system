import React, { useState } from 'react';
import { Copy, Check, Database } from 'lucide-react';

const DDL_SQL = `CREATE DATABASE IF NOT EXISTS library_management_db;
USE library_management_db;

CREATE TABLE admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id VARCHAR(20) NOT NULL UNIQUE,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    mobile_number VARCHAR(30) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    status TINYINT(1) NOT NULL DEFAULT 1,
    reg_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updation_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL UNIQUE,
    status TINYINT(1) NOT NULL DEFAULT 1,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE authors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL UNIQUE,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE books (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    isbn VARCHAR(40) NOT NULL UNIQUE,
    category_id INT NOT NULL,
    author_id INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    is_issued TINYINT(1) NOT NULL DEFAULT 0,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON UPDATE CASCADE ON DELETE RESTRICT,
    FOREIGN KEY (author_id) REFERENCES authors(id) ON UPDATE CASCADE ON DELETE RESTRICT
);

CREATE TABLE issued_books (
    id INT AUTO_INCREMENT PRIMARY KEY,
    book_id INT NOT NULL,
    student_id VARCHAR(20) NOT NULL,
    issued_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    return_date DATETIME NULL,
    fine_usd DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    return_status TINYINT(1) NOT NULL DEFAULT 0,
    FOREIGN KEY (book_id) REFERENCES books(id) ON UPDATE CASCADE ON DELETE RESTRICT,
    FOREIGN KEY (student_id) REFERENCES students(student_id) ON UPDATE CASCADE ON DELETE RESTRICT
);`;

function TableSvgCard({ x, y, width = 255, title, accent = '#6366f1', fields }) {
  const rowH = 22;
  const headerH = 34;
  const height = headerH + fields.length * rowH + 10;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect width={width} height={height} rx="10" fill="#111827" stroke="#1f2937" strokeWidth="1.5" />
      <path
        d={`M 0 10 Q 0 0 10 0 L ${width - 10} 0 Q ${width} 0 ${width} 10 L ${width} ${headerH} L 0 ${headerH} Z`}
        fill={accent}
        fillOpacity="0.2"
      />
      <line x1="0" y1={headerH} x2={width} y2={headerH} stroke="#1f2937" strokeWidth="1.5" />
      <text x="12" y="22" fill="#f8fafc" fontSize="13" fontWeight="700" fontFamily="ui-monospace, monospace">
        {title}
      </text>

      {fields.map((f, idx) => {
        const fy = headerH + 20 + idx * rowH;
        return (
          <g key={f.name}>
            {f.badge && (
              <rect
                x="10"
                y={fy - 11}
                width="26"
                height="15"
                rx="4"
                fill={f.badge === 'PK' ? '#10b981' : f.badge === 'FK' ? '#6366f1' : '#f59e0b'}
                fillOpacity="0.22"
              />
            )}
            {f.badge && (
              <text
                x="23"
                y={fy}
                textAnchor="middle"
                fill={f.badge === 'PK' ? '#34d399' : f.badge === 'FK' ? '#818cf8' : '#fbbf24'}
                fontSize="9"
                fontWeight="700"
                fontFamily="ui-monospace, monospace"
              >
                {f.badge}
              </text>
            )}
            <text
              x={f.badge ? 42 : 12}
              y={fy}
              fill="#e2e8f0"
              fontSize="11"
              fontFamily="ui-monospace, monospace"
            >
              {f.name}
            </text>
            <text
              x={width - 10}
              y={fy}
              textAnchor="end"
              fill="#94a3b8"
              fontSize="10"
              fontFamily="ui-monospace, monospace"
            >
              {f.type}
            </text>
          </g>
        );
      })}
    </g>
  );
}

export default function SchemaErTab() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(DDL_SQL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-[#1f2937] pb-4 flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-400">
          <Database className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">MySQL Database Schema &amp; ER Diagram</h1>
          <p className="text-sm text-slate-400">
            Interactive Entity-Relationship diagram of all 6 normalized MySQL tables with PK, FK, and UQ constraints
          </p>
        </div>
      </div>

      <div className="bg-[#111827] border border-[#1f2937] rounded-2xl p-4 overflow-x-auto shadow-xl">
        <svg viewBox="0 0 1120 560" className="w-full min-w-[920px] h-auto">
          <defs>
            <marker id="arrow-indigo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#6366f1" />
            </marker>
            <marker id="arrow-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
            </marker>
          </defs>

          <path d="M 275 110 C 330 110, 330 155, 390 155" fill="none" stroke="#6366f1" strokeWidth="2" markerEnd="url(#arrow-indigo)" />
          <text x="285" y="102" fill="#94a3b8" fontSize="11" fontWeight="700">1</text>
          <text x="372" y="147" fill="#818cf8" fontSize="11" fontWeight="700">N</text>

          <path d="M 275 340 C 330 340, 330 178, 390 178" fill="none" stroke="#6366f1" strokeWidth="2" markerEnd="url(#arrow-indigo)" />
          <text x="285" y="332" fill="#94a3b8" fontSize="11" fontWeight="700">1</text>
          <text x="372" y="195" fill="#818cf8" fontSize="11" fontWeight="700">N</text>

          <path d="M 655 90 C 715 90, 715 110, 780 110" fill="none" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow-emerald)" />
          <text x="665" y="82" fill="#94a3b8" fontSize="11" fontWeight="700">1</text>
          <text x="762" y="102" fill="#34d399" fontSize="11" fontWeight="700">N</text>

          <path d="M 655 375 C 725 375, 725 132, 780 132" fill="none" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow-emerald)" />
          <text x="665" y="367" fill="#94a3b8" fontSize="11" fontWeight="700">1</text>
          <text x="762" y="149" fill="#34d399" fontSize="11" fontWeight="700">N</text>

          <TableSvgCard
            x={20}
            y={30}
            title="categories"
            accent="#6366f1"
            fields={[
              { name: 'id', type: 'INT AUTO_INC', badge: 'PK' },
              { name: 'name', type: 'VARCHAR(120)', badge: 'UQ' },
              { name: 'status', type: 'TINYINT(1)' },
              { name: 'created_at', type: 'DATETIME' },
              { name: 'updated_at', type: 'DATETIME' },
            ]}
          />

          <TableSvgCard
            x={20}
            y={270}
            title="authors"
            accent="#6366f1"
            fields={[
              { name: 'id', type: 'INT AUTO_INC', badge: 'PK' },
              { name: 'name', type: 'VARCHAR(150)', badge: 'UQ' },
              { name: 'created_at', type: 'DATETIME' },
              { name: 'updated_at', type: 'DATETIME' },
            ]}
          />

          <TableSvgCard
            x={395}
            y={25}
            width={260}
            title="books"
            accent="#10b981"
            fields={[
              { name: 'id', type: 'INT AUTO_INC', badge: 'PK' },
              { name: 'title', type: 'VARCHAR(255)' },
              { name: 'isbn', type: 'VARCHAR(40)', badge: 'UQ' },
              { name: 'category_id', type: 'INT -> categories', badge: 'FK' },
              { name: 'author_id', type: 'INT -> authors', badge: 'FK' },
              { name: 'price', type: 'DECIMAL(10,2)' },
              { name: 'is_issued', type: 'TINYINT(1)' },
              { name: 'created_at', type: 'DATETIME' },
              { name: 'updated_at', type: 'DATETIME' },
            ]}
          />

          <TableSvgCard
            x={395}
            y={290}
            width={260}
            title="students"
            accent="#10b981"
            fields={[
              { name: 'id', type: 'INT AUTO_INC', badge: 'PK' },
              { name: 'student_id', type: 'SID001..014+', badge: 'UQ' },
              { name: 'full_name', type: 'VARCHAR(150)' },
              { name: 'email', type: 'VARCHAR(150)', badge: 'UQ' },
              { name: 'mobile_number', type: 'VARCHAR(30)' },
              { name: 'password_hash', type: 'VARCHAR(255)' },
              { name: 'status', type: 'TINYINT(1)' },
              { name: 'reg_date', type: 'DATETIME' },
              { name: 'updation_date', type: 'DATETIME' },
            ]}
          />

          <TableSvgCard
            x={785}
            y={35}
            width={310}
            title="issued_books"
            accent="#10b981"
            fields={[
              { name: 'id', type: 'INT AUTO_INC', badge: 'PK' },
              { name: 'book_id', type: 'INT -> books.id', badge: 'FK' },
              { name: 'student_id', type: 'SID -> students', badge: 'FK' },
              { name: 'issued_date', type: 'DATETIME' },
              { name: 'return_date', type: 'DATETIME NULL' },
              { name: 'fine_usd', type: 'DECIMAL(10,2)' },
              { name: 'return_status', type: 'TINYINT(1)' },
            ]}
          />

          <TableSvgCard
            x={785}
            y={300}
            width={310}
            title="admins"
            accent="#6366f1"
            fields={[
              { name: 'id', type: 'INT AUTO_INC', badge: 'PK' },
              { name: 'username', type: 'VARCHAR(100)', badge: 'UQ' },
              { name: 'password_hash', type: 'VARCHAR(255)' },
              { name: 'updated_at', type: 'DATETIME' },
            ]}
          />
        </svg>
      </div>

      <div className="bg-[#111827] border border-[#1f2937] rounded-2xl overflow-hidden shadow-xl">
        <div className="px-4 py-3 bg-[#0b1120] border-b border-[#1f2937] flex items-center justify-between">
          <span className="text-xs font-mono font-semibold text-slate-300">MySQL DDL (schema.sql)</span>
          <button
            type="button"
            onClick={handleCopy}
            className="btn btn-xs bg-indigo-600 hover:bg-indigo-500 border-none text-white"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied!' : 'Copy SQL'}
          </button>
        </div>
        <pre className="p-4 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
          <code>{DDL_SQL}</code>
        </pre>
      </div>
    </div>
  );
}