import { Car, Zap, Truck, Globe } from 'lucide-react';
import { getWhatsAppLink } from '../utils/whatsapp';

const categories = [
  {
    icon: Car,
    title: 'Carros a Combustão',
    description: 'Conforto e desempenho para o dia a dia.',
    gradient: 'from-blue-500 to-blue-600',
    whatsappType: 'combustao' as const,
  },
  {
    icon: Zap,
    title: 'Carros Elétricos',
    description: 'Sustentabilidade e economia em cada quilômetro.',
    gradient: 'from-green-500 to-emerald-600',
    whatsappType: 'eletrico' as const,
  },
  {
    icon: Truck,
    title: 'Vans e Furgões',
    description: 'Capacidade e segurança para transporte de carga.',
    gradient: 'from-orange-500 to-red-600',
    whatsappType: 'vans' as const,
  },
  {
    icon: Globe,
    title: 'Coleta de Containers / Importação & Exportação',
    description: 'Soluções logísticas internacionais integradas.',
    gradient: 'from-purple-500 to-indigo-600',
    whatsappType: 'logistica' as const,
  },
];

export default function Categories() {
  return (
    <section id="frota" className="py-12 md:py-24 bg-[#f5f5f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-[#09264d]">
            Escolha o tipo de veículo ideal para sua necessidade
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Frota moderna, eficiente e pronta para qualquer operação.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
            >
              <div
                className={`w-16 h-16 bg-gradient-to-br ${category.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <category.icon size={32} className="text-white" />
              </div>

              <h3 className="text-xl font-bold text-[#09264d] mb-3 leading-tight">
                {category.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {category.description}
              </p>

              <a
                href={getWhatsAppLink(category.whatsappType)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 text-[#0b53b4] font-semibold flex items-center space-x-2 group-hover:translate-x-2 transition-transform duration-300"
              >
                <span>Saiba mais</span>
                <span>→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
