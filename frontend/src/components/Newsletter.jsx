import { Mail } from 'lucide-react';

export default function Newsletter() {
  return (
    <section className="py-20 px-12">
      <div className="max-w-[1280px] mx-auto bg-[#015f9f] rounded-3xl p-12 md:p-20 relative overflow-hidden shadow-xl">
        <div
          className="absolute right-0 top-0 w-1/3 h-full pointer-events-none opacity-10"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 0.5px, transparent 0.5px)',
            backgroundSize: '24px 24px',
          }}
        />

        <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-white text-2xl md:text-3xl font-bold mb-3">
              Mantente al día con Java-Limo++
            </h2>
            <p className="text-blue-200">
              Recibe los últimos concursos, recursos y noticias del club directamente en tu correo.
            </p>
          </div>

          <form className="flex gap-2 bg-white/10 p-2 rounded-2xl backdrop-blur-md">
            <div className="flex-grow flex items-center gap-2 px-4">
              <Mail size={18} className="text-white/60" />
              <input
                type="email"
                placeholder="estudiante@itsh.edu.mx"
                className="bg-transparent border-none text-white placeholder:text-white/60 focus:ring-0 focus:outline-none w-full"
              />
            </div>
            <button
              type="submit"
              className="bg-white text-[#015f9f] px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors whitespace-nowrap"
            >
              Suscribirse
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}