import { Zap } from 'lucide-react';
import { getWhatsAppLink } from '../utils/whatsapp';

const features = [
  {
    icon: Zap,
    text: 'Autonomia de até 400 km',
  },
  {
    icon: Zap,
    text: 'Recarga rápida',
  },
  {
    icon: Zap,
    text: 'Manutenção reduzida',
  },
  {
    icon: Zap,
    text: '100% elétrico',
  },
];

export default function ElectricFleet() {
  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 bg-green-100 px-4 py-2 rounded-full">
              <Zap size={18} className="text-green-600" />
              <span className="text-sm font-semibold text-green-700">100% Sustentável</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-[#09264d] leading-tight">
              Frota elétrica pronta para o futuro
            </h2>

            <p className="text-xl text-gray-600 leading-relaxed">
              Veículos 100% elétricos com autonomia de até 400 km, recarga rápida e manutenção reduzida.
              Ideal para quem busca desempenho sem poluir.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 bg-[#f5f5f5] rounded-xl p-4 hover:bg-[#0b53b4]/5 transition-colors duration-300"
                >
                  <div className="w-10 h-10 bg-[#0b53b4] rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon size={20} className="text-white" />
                  </div>
                  <span className="font-semibold text-[#09264d] text-sm md:text-base">{feature.text}</span>
                </div>
              ))}
            </div>

            <a
              href={getWhatsAppLink('cotacaoEletrica')}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0b53b4] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#0d5ec9] transition-all duration-300 hover:shadow-xl hover:scale-105 inline-flex items-center space-x-2"
            >
              <span>Solicitar cotação elétrica</span>
              <Zap size={20} />
            </a>
          </div>

          <div className="relative">
            <img
              src="https://i.ibb.co/0ywSbvLp/20231208-carroseletricos.jpg"
              alt="Carros Elétricos"
              className="rounded-3xl w-full h-auto object-cover shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
