import { MapPin, ArrowUpRight } from 'lucide-react';

const eventos = [
  {
    dia: '15',
    mes: 'OCT',
    titulo: 'Taller de Algoritmos',
    descripcion: 'Estructuras de datos avanzadas y técnicas de optimización para programación competitiva.',
    lugar: 'Laboratorio Principal, Aula 302',
    estado: 'Activo',
    estadoColor: 'bg-[#006947] text-white',
    imagen: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfyrflY-tzeNDfsz08vIdr78s4r8vp9F9aQxpI9XoedlAhWB0BywLR-qEd8SEPnwxjM5osdEieoz1GX6QrZgRxMsmwsl3HWan7XO7xmpIQYjOwbCRxejTHmdEmBUyTqJZ0HbgYp0L533PMo8SRhCCFlkZcpTxfoEPwzAXoyoKJcL4bOc6JYuKvefowWjWL9ItMKC_GmjedfMC-ti9Y2yv7oejg9LZW17SwPICLQ_cHaNXFFBzG4rYdlw',
  },
  {
    dia: '02',
    mes: 'NOV',
    titulo: 'Hackathon Anual de Programación',
    descripcion: '24 horas de programación ininterrumpida, innovación y premios para todos los niveles.',
    lugar: 'Centro de Innovación',
    estado: 'Próximo',
    estadoColor: 'bg-[#015f9f] text-white',
    imagen: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0QVjH-Tr6x-oNXR8xYr-xkrxuT3Qr0CxlVs-qUm3ta1sDlOejQQrMs2TkOk62LSDH19sLh3Rad-jCdN5UiJaN8iCJEf0l3gOi0JUh4iiwSyJNZwHvj4pv7rKvWilbyy7lLAI344R9keI6J5sacHTY8lKC8wICwHaF3GpuPB7KttXMWq22uTk1RwEAhyLtKZFJfT4HR3e7DKmZzFxZx7YGJQ1XWZdfWhM5IaI1SjCJ6UMo1QgdxnICFw',
  },
  {
    dia: '20',
    mes: 'NOV',
    titulo: 'Conferencia: Ética en la IA',
    descripcion: 'Explorando las implicaciones éticas de los modelos de lenguaje en la ingeniería moderna.',
    lugar: 'Gran Auditorio B',
    estado: 'Próximo',
    estadoColor: 'bg-[#015f9f] text-white',
    imagen: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnNx9BT6-S4XX3xeaCNlCYrEI8YULzp6ycSAxwRw1IBu39aUBlvpY_9cLKEwPzyVzGFkjhosiaEd1w6bcv1_Uv-lHUAbH3KZqu5jxIvzEjD-sQ3JmHn1lqbq7_tBz-NhCA6_gi3HMq6KIre6uLBx8yUrBRhRcpdjX8TZUr5zBZNg97Cm_t97Wil8szHlVS_WkP9QPyMw99Qc7nKRq3gkdcS8Xkgy2-YfqNP7110SRLE788xgNVIHoatg',
  },
];

export default function Eventos() {
  return (
    <section className="py-20 bg-[#f8f9ff]">
      <div className="max-w-[1280px] mx-auto px-12">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Próximos Eventos</h2>
            <p className="text-gray-500 mt-1">Desarrolla tus habilidades con nuestros encuentros técnicos regulares.</p>
          </div>
          <a href="#" className="text-[#015f9f] font-bold flex items-center gap-1 hover:underline">
            Ver todos
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {eventos.map((evento, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative h-64 w-full rounded-xl overflow-hidden mb-4 shadow-md">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url('${evento.imagen}')` }}
                />
                <div className={`absolute top-4 left-4 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider ${evento.estadoColor}`}>
                  {evento.estado}
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex flex-col items-center min-w-[40px]">
                  <span className="font-bold text-[#015f9f] text-2xl leading-none">{evento.dia}</span>
                  <span className="text-xs uppercase text-gray-500 font-bold">{evento.mes}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-[#015f9f] transition-colors">
                    {evento.titulo}
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">{evento.descripcion}</p>
                  <div className="flex items-center gap-1 mt-2 text-gray-400 text-xs">
                    <MapPin size={14} />
                    <span>{evento.lugar}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}