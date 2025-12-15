import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-900 p-4 font-sans">
      <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-12 tracking-tight">
        POS <span className="text-orange-500">TAKOYAKI</span> SYSTEM
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
        
        <Link href="/kasir" className="group">
          <div className="bg-white hover:bg-orange-50 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 cursor-pointer h-full flex flex-col items-center justify-center border-b-8 border-blue-600">
            <span className="text-6xl mb-4">🛒</span>
            <h2 className="text-3xl font-bold text-gray-800">Kasir</h2>
            <p className="mt-2 text-gray-500 font-medium">Input Penjualan</p>
          </div>
        </Link>

        <Link href="/belanja" className="group">
          <div className="bg-white hover:bg-orange-50 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 cursor-pointer h-full flex flex-col items-center justify-center border-b-8 border-orange-600">
            <span className="text-6xl mb-4">📦</span>
            <h2 className="text-3xl font-bold text-gray-800">Belanja</h2>
            <p className="mt-2 text-gray-500 font-medium">Restock Bahan</p>
          </div>
        </Link>

        <Link href="/laporan" className="group">
          <div className="bg-white hover:bg-orange-50 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 cursor-pointer h-full flex flex-col items-center justify-center border-b-8 border-green-600">
            <span className="text-6xl mb-4">📊</span>
            <h2 className="text-3xl font-bold text-gray-800">Laporan</h2>
            <p className="mt-2 text-gray-500 font-medium">Data Keuangan</p>
          </div>
        </Link>

      </div>
    </main>
  );
}