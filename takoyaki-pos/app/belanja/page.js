'use client';
import { useState } from 'react';
import { BAHAN_BAKU } from '../data/items';
import Link from 'next/link';

export default function BelanjaPage() {
  const [cart, setCart] = useState([]);
  const [belanjaCategory, setBelanjaCategory] = useState('AC'); // AC or BC
  const [isSuccess, setIsSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState('Bahan Baku');

  const categories = ['Bahan Baku', 'Isian', 'Packaging', 'Bahan Utama', 'Finishing', 'URGEN'];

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
    if (existing.qty === 1) setCart(cart.filter((x) => x.id !== id));
    else setCart(cart.map((x) => (x.id === id ? { ...x, qty: x.qty - 1 } : x)));
  };

  const totalAmount = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return alert("Belanjaan kosong!");

    const expense = {
      id: Date.now(),
      date: new Date().toISOString(),
      items: cart,
      total: totalAmount,
      category: belanjaCategory,
      type: 'EXPENSE',
      method: 'Cash'
    };

    const oldData = JSON.parse(localStorage.getItem('expenses') || '[]');
    localStorage.setItem('expenses', JSON.stringify([expense, ...oldData]));

    setCart([]);
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 2000);
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans overflow-hidden">
      <div className="w-2/3 flex flex-col h-full">
        <div className="bg-white p-4 shadow-sm flex justify-between items-center z-10">
           <h1 className="text-2xl font-bold text-orange-700">Belanja Stok (Kulakan)</h1>
           <Link href="/" className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 font-bold">🏠 Home</Link>
        </div>

        <div className="bg-white px-4 py-2 border-b flex gap-2 overflow-x-auto no-scrollbar">
            {categories.map(cat => (
                <button 
                    key={cat}
                    onClick={() => setActiveTab(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition ${activeTab === cat ? 'bg-orange-600 text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                    {cat}
                </button>
            ))}
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 pb-20 grid grid-cols-2 md:grid-cols-3 gap-4">
            {BAHAN_BAKU.filter(i => i.category === activeTab).map((item) => (
            <div 
                key={item.id} 
                onClick={() => addToCart(item)}
                className="bg-white p-4 rounded-xl shadow-sm cursor-pointer hover:bg-orange-50 transition border border-gray-200 flex flex-col justify-between"
            >
                <div>
                    <h3 className="font-bold text-gray-800">{item.name}</h3>
                    <span className="text-xs bg-gray-200 px-2 py-1 rounded text-gray-600">{item.unit}</span>
                </div>
                <p className="text-orange-600 font-mono font-bold mt-2">Rp {item.price.toLocaleString()}</p>
            </div>
            ))}
        </div>
      </div>

      <div className="w-1/3 bg-white shadow-2xl flex flex-col h-full border-l border-gray-300 z-20">
        <div className="p-6 bg-orange-700 text-white">
            <h2 className="text-xl font-bold text-center">LIST BELANJA</h2>
        </div>
        
        <div className="p-4 bg-orange-50 border-b border-orange-200">
            <p className="mb-2 font-bold text-gray-700 text-sm">Pilih Waktu Belanja:</p>
            <div className="flex bg-white rounded-lg p-1 border">
                <button 
                    onClick={() => setBelanjaCategory('AC')}
                    className={`flex-1 py-2 rounded text-sm font-bold ${belanjaCategory === 'AC' ? 'bg-orange-600 text-white shadow' : 'text-gray-500'}`}
                >
                    AC (After Close)
                </button>
                <button 
                    onClick={() => setBelanjaCategory('BC')}
                    className={`flex-1 py-2 rounded text-sm font-bold ${belanjaCategory === 'BC' ? 'bg-orange-600 text-white shadow' : 'text-gray-500'}`}
                >
                    BC (Before Close)
                </button>
            </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 && <p className="text-center text-gray-400 mt-4">Keranjang belanja kosong</p>}
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between items-center border-b pb-2">
              <div className="w-1/2">
                <p className="font-bold text-sm text-gray-800">{item.name}</p>
                <p className="text-xs text-gray-500">@ Rp {item.price.toLocaleString()}</p>
              </div>
              <div className="flex items-center space-x-2 bg-gray-100 rounded px-2">
                <button onClick={() => decreaseQty(item.id)} className="text-red-600 font-bold">-</button>
                <span className="font-bold text-sm w-6 text-center">{item.qty}</span>
                <button onClick={() => addToCart(item)} className="text-green-600 font-bold">+</button>
              </div>
              <div className="text-right w-1/4 font-mono font-bold text-sm">
                {(item.price * item.qty).toLocaleString()}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t">
            <div className="flex justify-between text-lg font-bold mb-4">
                <span>Total Modal</span>
                <span className="text-orange-600">Rp {totalAmount.toLocaleString()}</span>
            </div>
            <button 
                onClick={handleCheckout}
                className="w-full bg-orange-600 text-white py-3 rounded-xl font-bold hover:bg-orange-700 transition"
            >
                SIMPAN BELANJA
            </button>
             {isSuccess && <p className="text-green-600 text-center mt-2 font-bold">✅ Data Tersimpan!</p>}
        </div>
      </div>
    </div>
  );
}