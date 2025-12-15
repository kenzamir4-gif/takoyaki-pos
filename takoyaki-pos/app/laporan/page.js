'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function LaporanPage() {
  const [activeTab, setActiveTab] = useState('keuangan'); // riwayat-beli, riwayat-belanja, keuangan
  const [transactions, setTransactions] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [filterDate, setFilterDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    // Load Data
    const tx = JSON.parse(localStorage.getItem('transactions') || '[]');
    const ex = JSON.parse(localStorage.getItem('expenses') || '[]');
    setTransactions(tx);
    setExpenses(ex);
  }, []);

  // Filter Data Logic
  const filteredTx = transactions.filter(t => t.date.startsWith(filterDate));
  const filteredEx = expenses.filter(e => e.date.startsWith(filterDate));

  // Kalkulasi Keuangan
  const incomeCash = filteredTx.filter(t => t.method === 'Cash').reduce((sum, t) => sum + t.total, 0);
  const incomeTf = filteredTx.filter(t => t.method === 'Transfer').reduce((sum, t) => sum + t.total, 0);
  const totalIncome = incomeCash + incomeTf;

  const expenseTotal = filteredEx.reduce((sum, e) => sum + e.total, 0);
  // Asumsi expense juga bisa dipisah methodnya kalau nanti di update, skrg anggap cash
  const expenseCash = filteredEx.filter(e => e.method === 'Cash').reduce((sum, e) => sum + e.total, 0);
  const expenseTf = filteredEx.filter(e => e.method === 'Transfer').reduce((sum, e) => sum + e.total, 0);

  const profit = totalIncome - expenseTotal;

  return (
    <div className="min-h-screen bg-gray-100 font-sans p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800">Laporan & Data</h1>
            <Link href="/" className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 font-bold">🏠 Home</Link>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-2 mb-6">
            <button 
                onClick={() => setActiveTab('riwayat-beli')}
                className={`px-6 py-3 rounded-t-lg font-bold ${activeTab === 'riwayat-beli' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600'}`}
            >
                Riwayat Pembelian
            </button>
            <button 
                onClick={() => setActiveTab('riwayat-belanja')}
                className={`px-6 py-3 rounded-t-lg font-bold ${activeTab === 'riwayat-belanja' ? 'bg-orange-600 text-white' : 'bg-white text-gray-600'}`}
            >
                Riwayat Belanja
            </button>
            <button 
                onClick={() => setActiveTab('keuangan')}
                className={`px-6 py-3 rounded-t-lg font-bold ${activeTab === 'keuangan' ? 'bg-green-600 text-white' : 'bg-white text-gray-600'}`}
            >
                Data Keuangan
            </button>
        </div>

        {/* Content Area */}
        <div className="bg-white p-6 rounded-b-lg rounded-tr-lg shadow-lg min-h-[500px]">
            
            {/* Filter Tanggal (Global) */}
            <div className="mb-6 flex items-center space-x-4 bg-gray-50 p-4 rounded border">
                <span className="font-bold text-gray-700">Filter Tanggal:</span>
                <input 
                    type="date" 
                    value={filterDate}
                    onChange={(e) => setFilterDate(e.target.value)}
                    className="p-2 border rounded"
                />
            </div>

            {/* TAB 1: RIWAYAT PEMBELIAN (JUALAN) */}
            {activeTab === 'riwayat-beli' && (
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-blue-50 border-b-2 border-blue-200">
                                <th className="p-3">Tanggal</th>
                                <th className="p-3">Nama Pelanggan</th>
                                <th className="p-3">Menu Item</th>
                                <th className="p-3">Jml</th>
                                <th className="p-3">Harga Satuan</th>
                                <th className="p-3">Total</th>
                                <th className="p-3">Metode</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTx.length === 0 && <tr><td colSpan="7" className="p-4 text-center text-gray-400">Tidak ada data di tanggal ini</td></tr>}
                            {filteredTx.map((t) => (
                                t.items.map((item, idx) => (
                                    <tr key={`${t.id}-${idx}`} className="border-b hover:bg-gray-50">
                                        <td className="p-3 text-sm">{new Date(t.date).toLocaleTimeString()}</td>
                                        <td className="p-3 font-bold">{t.customer}</td>
                                        <td className="p-3">{item.name}</td>
                                        <td className="p-3">{item.qty}</td>
                                        <td className="p-3 text-gray-500">{item.price.toLocaleString()}</td>
                                        <td className="p-3 font-bold">{(item.price * item.qty).toLocaleString()}</td>
                                        <td className="p-3"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">{t.method}</span></td>
                                    </tr>
                                ))
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* TAB 2: RIWAYAT BELANJA (STOK) */}
            {activeTab === 'riwayat-belanja' && (
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-orange-50 border-b-2 border-orange-200">
                                <th className="p-3">Tanggal</th>
                                <th className="p-3">Nama Bahan</th>
                                <th className="p-3">Jml</th>
                                <th className="p-3">Harga Satuan</th>
                                <th className="p-3">Total</th>
                                <th className="p-3">Kategori</th>
                                <th className="p-3">Waktu</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredEx.length === 0 && <tr><td colSpan="7" className="p-4 text-center text-gray-400">Tidak ada data belanja di tanggal ini</td></tr>}
                            {filteredEx.map((t) => (
                                t.items.map((item, idx) => (
                                    <tr key={`${t.id}-${idx}`} className="border-b hover:bg-gray-50">
                                        <td className="p-3 text-sm">{new Date(t.date).toLocaleTimeString()}</td>
                                        <td className="p-3 font-bold">{item.name}</td>
                                        <td className="p-3">{item.qty}</td>
                                        <td className="p-3 text-gray-500">{item.price.toLocaleString()}</td>
                                        <td className="p-3 font-bold text-orange-600">{(item.price * item.qty).toLocaleString()}</td>
                                        <td className="p-3 text-sm">{item.category}</td>
                                        <td className="p-3"><span className="bg-gray-200 px-2 py-1 rounded text-xs font-bold">{t.category}</span></td>
                                    </tr>
                                ))
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* TAB 3: DATA KEUANGAN (EXCEL STYLE) */}
            {activeTab === 'keuangan' && (
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* PEMASUKAN */}
                        <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                            <h3 className="text-xl font-bold text-blue-800 mb-4">Pemasukan</h3>
                            <div className="flex justify-between mb-2">
                                <span>Tunai (Cash)</span>
                                <span className="font-mono">Rp {incomeCash.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between mb-2">
                                <span>Transfer</span>
                                <span className="font-mono">Rp {incomeTf.toLocaleString()}</span>
                            </div>
                            <div className="border-t border-blue-200 mt-2 pt-2 flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span>Rp {totalIncome.toLocaleString()}</span>
                            </div>
                        </div>

                        {/* PENGELUARAN */}
                        <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                            <h3 className="text-xl font-bold text-red-800 mb-4">Pengeluaran</h3>
                            <div className="flex justify-between mb-2">
                                <span>Tunai (Cash)</span>
                                <span className="font-mono">Rp {expenseCash.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between mb-2">
                                <span>Transfer</span>
                                <span className="font-mono">Rp {expenseTf.toLocaleString()}</span>
                            </div>
                            <div className="border-t border-red-200 mt-2 pt-2 flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span>Rp {expenseTotal.toLocaleString()}</span>
                            </div>
                        </div>

                        {/* BERSIH */}
                        <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                            <h3 className="text-xl font-bold text-green-800 mb-4">Laba Bersih</h3>
                             <div className="flex justify-between mb-2">
                                <span>Total Pemasukan</span>
                                <span className="font-mono text-blue-600">Rp {totalIncome.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between mb-2">
                                <span>Total Pengeluaran</span>
                                <span className="font-mono text-red-600">- Rp {expenseTotal.toLocaleString()}</span>
                            </div>
                            <div className="border-t border-green-200 mt-2 pt-2 flex justify-between font-bold text-2xl text-green-700">
                                <span>Net Profit</span>
                                <span>Rp {profit.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}

        </div>
      </div>
    </div>
  );
}