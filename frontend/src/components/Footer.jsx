import { Mail, GitBranch, MessageSquare } from 'lucide-react';

const navegacion = ['Inicio', 'Nosotros', 'Recursos', 'Noticias'];
const comunidad = ['Concursos', 'Eventos', 'Únete al Club', 'Salón de la Fama'];

export default function Footer() {
  return (
    <footer className="bg-[#131b2e] w-full py-20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 px-12 max-w-[1280px] mx-auto">

        <div className="flex flex-col gap-4">
          <span className="text-2xl font-bold text-white">Java-Limo++</span>
          <p className="text-gray-400 text-sm leading-relaxed">
            Impulsando a la próxima generación de ingenieros en sistemas a través de la
            programación competitiva y la excelencia académica.
          </p>
          <div className="flex gap-4 mt-2">
            <a href="#" className="text-white hover:opacity-70 transition-opacity">
              <Mail size={20} />
            </a>
            <a href="#" className="text-white hover:opacity-70 transition-opacity">
              <GitBranch size={20} />
            </a>
            <a href="#" className="text-white hover:opacity-70 transition-opacity">
              <MessageSquare size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">
            Navegación
          </h4>
          <div className="flex flex-col gap-2">
            {navegacion.map((item) => (
              <a key={item} href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                {item}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">
            Comunidad
          </h4>
          <div className="flex flex-col gap-2">
            {comunidad.map((item) => (
              <a key={item} href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                {item}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">
            Contáctanos
          </h4>
          <p className="text-gray-400 text-sm leading-relaxed">
            Ingeniería en Sistemas Computacionales
            <br />
            ITSH — Huetamo, Michoacán
          </p>
          <p className="text-white font-bold mt-3 text-sm">java.limo@itsh.edu.mx</p>
        </div>
      </div>

      <div className="mt-16 pt-6 border-t border-white/10 max-w-[1280px] mx-auto px-12">
        <p className="text-gray-500 text-center text-xs">
          © 2025 Java-Limo++. Rigor en el código, comunidad en espíritu.
        </p>
      </div>
    </footer>
  );
}