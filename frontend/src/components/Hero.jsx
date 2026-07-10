export default function Hero() {
  return (
    <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-[#f2f3f9]">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'radial-gradient(#015f9f 0.5px, transparent 0.5px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="absolute right-0 top-0 w-1/2 h-full hidden lg:block overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAz8uXQcCgErhnuVjYPuRArpuzU16W2y29Vt7bIxiQaB4EULlyksLQGfa-jLA7whHNeOnvKupubfecZC8IC-KYwdb1hF1_SMZ--KTlU-fhEhU3GFb_uUAyXS0oaz5El5pcgE77K87T3ZXCiyC4oirAS9e-PX2XrgejiBz_kdydCvwr20ZgHSoi8ZSAJq-megffj3X88IwBy_QcJXW5A3bz6l_7VyOi9NzLQH8KM76QJbha78IQaMft_rg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f2f3f9] to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-12 w-full">
        <div className="max-w-2xl">
          <span className="inline-block px-3 py-1 mb-6 bg-[#d1e4ff] text-[#00497c] rounded-full text-xs font-semibold tracking-wide uppercase">
            Club de Programación Universitario
          </span>
          <h1 className="text-6xl font-bold text-[#015f9f] mb-4 leading-tight">
            Java-Limo++
          </h1>
          <p className="text-2xl text-gray-500 mb-12">
            Rigor en el Código,{' '}
            <span className="text-[#015f9f] font-bold">Comunidad en el Espíritu.</span>
          </p>
          <div className="flex flex-wrap gap-6">
            <button className="bg-[#015f9f] text-white px-12 py-4 rounded-xl font-bold flex items-center gap-2 hover:-translate-y-0.5 transition-all shadow-md">
              <span>Únete a la Comunidad</span>
              <span>→</span>
            </button>
            <button className="border border-[#015f9f] text-[#015f9f] px-12 py-4 rounded-xl font-bold hover:bg-blue-50 transition-all">
              Ver Recursos
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}