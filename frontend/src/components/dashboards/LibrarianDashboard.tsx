import React, { useState } from 'react';
import { BookOpen, Search, QrCode, Download } from 'lucide-react';

export const LibrarianDashboard: React.FC = () => {
  const [search, setSearch] = useState('');

  const books = [
    { id: 'b1', title: 'Artificial Intelligence: A Modern Approach (4th Ed)', author: 'Stuart Russell & Peter Norvig', isbn: '978-0134610993', available: 5, total: 8, digital: true },
    { id: 'b2', title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', isbn: '978-1491903063', available: 2, total: 6, digital: true },
    { id: 'b3', title: 'Deep Learning with Python', author: 'François Chollet', isbn: '978-1617294433', available: 0, total: 4, digital: true },
  ];

  return (
    <div className="space-y-6">
      <div className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-3xl flex justify-between items-center">
        <div>
          <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 rounded-full text-xs font-mono">
            Digital Library & Inventory Hub
          </span>
          <h2 className="text-2xl font-bold text-white mt-2">Central Campus Library Desk</h2>
          <p className="text-xs text-slate-400">Marcus Vance – Head Librarian</p>
        </div>

        <button className="flex items-center space-x-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition">
          <QrCode className="w-4 h-4" />
          <span>Scan ISBN / QR</span>
        </button>
      </div>

      <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-indigo-400" /> Book Catalog & e-Books Repository
          </h3>
          <div className="flex items-center space-x-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 w-64">
            <Search className="w-3.5 h-3.5 text-slate-500" />
            <input 
              type="text"
              placeholder="Search title, author..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent border-none outline-none text-xs text-white placeholder-slate-500 w-full"
            />
          </div>
        </div>

        <div className="space-y-3">
          {books.map((b) => (
            <div key={b.id} className="p-4 bg-slate-900 rounded-xl border border-slate-800 flex justify-between items-center">
              <div>
                <h4 className="text-xs font-bold text-white">{b.title}</h4>
                <p className="text-[11px] text-slate-400">Author: {b.author} | ISBN: {b.isbn}</p>
                <span className="inline-block mt-1 text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">e-PDF Ready</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-xs text-slate-300"><b className="text-emerald-400">{b.available}</b> / {b.total} copies available</span>
                <button className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold flex items-center gap-1">
                  <Download className="w-3.5 h-3.5" /> Read Digital
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
