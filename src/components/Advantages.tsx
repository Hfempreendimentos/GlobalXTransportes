import { Leaf, DollarSign, Map, HeadphonesIcon } from 'lucide-react';

const advantages = [
  {
    icon: Leaf,
    title: 'Sustentabilidade real',
    description: 'Frota 100% preparada para energia limpa.',
  },
  {
    icon: DollarSign,
    title: 'Mais economia',
    description: 'Reduza custos de combustível e manutenção.',
  },
  {
    icon: Map,
    title: 'Gestão inteligente',
    description: 'Monitoramento e rastreamento em tempo real.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Suporte 24h',
    description: 'Assistência em todo o território nacional.',
  },
];

export default function Advantages() {
  return (
    <section id="vantagens" className="py-12 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-[#09264d]">
            Por que escolher a Global X Transportes?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Tecnologia, economia e compromisso com o futuro.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {advantages.map((advantage, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-[#f5f5f5] to-white rounded-2xl p-8 border border-gray-200 hover:border-[#0b53b4] transition-all duration-300 hover:shadow-xl"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#0b53b4]/5 rounded-bl-full"></div>

              <div className="relative">
                <div className="w-14 h-14 bg-[#0b53b4] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <advantage.icon size={28} className="text-white" />
                </div>

                <h3 className="text-xl font-bold text-[#09264d] mb-3">
                  {advantage.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {advantage.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
