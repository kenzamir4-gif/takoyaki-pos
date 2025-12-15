'use client';
import { useState, useEffect } from 'react';
import { MENU_ITEMS } from '../data/items';
import Link from 'next/link';

export default function KasirPage() {
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [isSuccess, setIsSuccess] = useState(false);

  // Load cart from local storage if exists (optional, removed for fresh start on reload)
  
  const addToCart = (item) => {
    const existing = cart.find((x) => x.id === item.id);
    if (existing) {
      setCart(cart.map((x) => (x.id === item.id ? { ...x, qty: x.qty + 1 } : x)));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const decreaseQty = (id) => {
    const existing = cart.find((x) => x.id === id);
    if (existing.qty === 1) {
      setCart(cart.filter((x) => x.id !== id));
    } else {
      setCart(cart.map((x) => (x.id === id ? { ...x, qty: x.qty - 1 } : x)));
    }
  };

  const handleQtyChange = (id, val) => {
    const value = parseInt(val);
    if (value > 0) {
      setCart(cart.map((x) => (x.id === id ? { ...x, qty: value } : x)));
    }
  };

  const totalAmount = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return alert("Keranjang kosong!");

    const transaction = {
      id: Date.now(),
      date: new Date().toISOString(),
      customer: customerName || 'Tidak Tertulis',
      items: cart,
      total: totalAmount,
      method: paymentMethod,
      type: 'INCOME'
    };

    const oldData = JSON.parse(localStorage.getItem('transactions') || '[]');
    localStorage.setItem('transactions', JSON.stringify([transaction, ...oldData]));

    setCart([]);
    setCustomerName('');
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 2000);
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans overflow-hidden">
      {/* KIRI: Menu */}
      <div className="w-2/3 flex flex-col h-full">
        <div className="bg-white p-4 shadow-sm z-10 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-800">Kasir Jualan</h1>
            <Link href="/" className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 font-bold">🏠 Home</Link>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 pb-20">
            {['Takoyaki', 'Okonomiyaki', 'Extra'].map((cat) => (
            <div key={cat} className="mb-8">
                <h2 className="text-xl font-bold text-gray-700 mb-4 px-2 border-l-4 border-orange-500">{cat}</h2>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {MENU_ITEMS.filter(i => i.category === cat).map((item) => (
                    <button 
                    key={item.id} 
                    onClick={() => addToCart(item)}
                    className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100 hover:border-orange-300 text-left group active:scale-95"
                    >
                    <h3 className="font-bold text-gray-800 text-lg group-hover:text-orange-600">{item.name}</h3>
                    <p className="text-gray-500 mt-1">Rp {item.price.toLocaleString()}</p>
                    </button>
                ))}
                </div>
            </div>
            ))}
        </div>
      </div>

      {/* KANAN: Struk */}
      <div className="w-1/3 bg-white shadow-2xl flex flex-col h-full border-l border-gray-200 z-20">
        <div className="p-6 bg-gray-800 text-white shadow-lg">
            <h2 className="text-2xl font-bold text-center">STRUK PESANAN</h2>
            <div className="text-xs text-center text-gray-400 mt-1">{new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
        </div>
        
        <div className="p-4 space-y-3 bg-gray-50 border-b">
            <input 
                type="text" 
                placeholder="Nama Pelanggan (Opsional)" 
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
            />
            <select 
                className="w-full p-3 border border-gray-300 rounded-lg bg-white"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
            >
                <option value="Cash">💵 Tunai (Cash)</option>
                <option value="Transfer">💳 Transfer Bank</option>
            </select>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 && (
            <div className="text-center text-gray-400 mt-10">Belum ada pesanan...</div>
          )}
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between items-start border-b border-dashed border-gray-300 pb-3">
              <div className="flex-1 pr-2">
                <p className="font-bold text-gray-800">{item.name}</p>
                <p className="text-xs text-gray-500">@ Rp {item.price.toLocaleString()}</p>
              </div>
              <div className="flex items-center space-x-1 bg-gray-100 rounded p-1">
                <button onClick={() => decreaseQty(item.id)} className="w-6 h-6 flex items-center justify-center bg-white rounded shadow text-red-600 font-bold">-</button>
                <input 
                    type="number" 
                    value={item.qty} 
                    onChange={(e) => handleQtyChange(item.id, e.target.value)}
                    className="w-10 text-center bg-transparent text-sm font-bold focus:outline-none"
                />
                <button onClick={() => addToCart(item)} className="w-6 h-6 flex items-center justify-center bg-white rounded shadow text-green-600 font-bold">+</button>
              </div>
              <div className="text-right w-20 font-mono font-bold text-gray-800">
                {(item.price * item.qty).toLocaleString()}
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-200">
            <div className="flex justify-between text-lg mb-4 text-gray-600">
                <span>Total Bayar</span>
                <span className="font-extrabold text-2xl text-gray-900">Rp {totalAmount.toLocaleString()}</span>
            </div>
            <button 
                onClick={handleCheckout}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold text-xl shadow-lg hover:shadow-xl transition transform active:scale-95"
            >
                CHECKOUT
            </button>
            {isSuccess && <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50">
                <div className="bg-white p-8 rounded-2xl animate-bounce">
                    <h3 className="text-2xl font-bold text-green-600">✅ Transaksi Berhasil!</h3>
                </div>
            </div>}
        </div>
      </div>
    </div>
  );
}