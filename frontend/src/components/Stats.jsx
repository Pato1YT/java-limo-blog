import { Users, Trophy, Code } from 'lucide-react';

const stats = [
  {
    icon: <Users size={24} className="text-[#015f9f]" />,
    value: '500+',
    label: 'Miembros activos en nuestra comunidad',
    bg: 'bg-[#d1e4ff]',
  },
  {
    icon: <Trophy size={24} className="text-[#006947]" />,
    value: '42',
    label: 'Concursos participados anualmente',
    bg: 'bg-[#6ffbbe]',
  },
  {
    icon: <Code size={24} className="text-[#565e74]" />,
    value: '1,250+',
    label: 'Problemas resueltos por estudiantes',
    bg: 'bg-[#dae2fd]',
  },
];

export default function Stats() {
  return (
    <section className="py-20 max-w-[1280px] mx-auto px-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-white p-12 rounded-xl border border-gray-200 shadow-sm flex flex-col items-start gap-4 hover:border-[#015f9f] transition-colors"
          >
            <div className={`w-12 h-12 rounded-lg ${stat.bg} flex items-center justify-center`}>
              {stat.icon}
            </div>
            <div>
              <span className="font-mono text-[40px] leading-none text-[#015f9f] font-bold">
                {stat.value}
              </span>
              <p className="text-gray-500 mt-2">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}