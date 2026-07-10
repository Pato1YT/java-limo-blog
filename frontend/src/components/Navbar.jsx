'use client';
import { useState } from 'react';

const links = ['Inicio', 'Nosotros', 'Concursos', 'Recursos', 'Noticias', 'Eventos'];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-white border-b border-gray-200 shadow-sm h-20">
      <div className="flex justify-between items-center px-12 h-full max-w-[1280px] mx-auto">
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="Java-Limo++ Logo" className="h-10 w-10 object-contain" />
          <span className="text-2xl font-bold text-[#015f9f]">Java-Limo++</span>
        </div>

        <nav className="hidden md:flex gap-6 items-center">
          {links.map((item) => (
            <a key={item} href="#" className="text-gray-600 hover:text-[#015f9f] transition-colors font-medium">
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className="bg-[#015f9f] text-white px-4 py-2 rounded-lg font-bold hover:opacity-90 transition-opacity">
            Contacto
          </button>
          <button className="md:hidden text-[#015f9f]" onClick={() => setMenuOpen(!menuOpen)}>
            <span className="text-2xl">☰</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-6 py-4 flex flex-col gap-4">
          {links.map((item) => (
            <a key={item} href="#" className="text-gray-600 hover:text-[#015f9f] font-medium">
              {item}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}