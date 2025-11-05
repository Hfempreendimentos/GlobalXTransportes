import { Handshake, TrendingUp, Shield, Users } from 'lucide-react';
import { getWhatsAppLink } from '../utils/whatsapp';

const benefits = [
  {
    icon: TrendingUp,
    text: 'Aumente seus lucros',
  },
  {
    icon: Shield,
    text: 'Segurança garantida',
  },
  {
    icon: Users,
    text: 'Suporte dedicado',
  },
];

export default function BePartner() {
  return (
    <section className="py-12 md:py-24 bg-gradient-to-br from-[#0b53b4] to-[#09264d] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-8 mb-12">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
            <Handshake size={18} className="text-white" />
            <span className="text-sm font-medium text-white">Oportunidade de Negócio</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Seja um parceiro Global X
          </h2>

          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Expanda seus negócios, terceirize frotas e aumente seus lucros com soluções sob medida
            para empresas e motoristas.
          </p>

          <div className="flex flex-wrap justify-center gap-6 pt-4">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-xl px-6 py-3 border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                <benefit.icon size={20} className="text-white" />
                <span className="text-white font-semibold">{benefit.text}</span>
              </div>
            ))}
          </div>

          <a
            href={getWhatsAppLink('parceria')}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-[#09264d] px-10 py-5 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all duration-300 hover:shadow-2xl hover:scale-105 inline-flex items-center space-x-2 mt-8"
          >
            <Handshake size={24} />
            <span>Cadastrar minha empresa</span>
          </a>
        </div>
      </div>
    </section>
  );
}
