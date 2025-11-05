import { ArrowRight, Sparkles } from 'lucide-react';
import { getWhatsAppLink } from '../utils/whatsapp';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #09264d 0%, #0b53b4 100%)',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#0b53b4]/20 to-transparent"></div>

      <div className="absolute top-20 right-10 w-72 h-72 bg-[#0b53b4] rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#09264d] rounded-full blur-3xl opacity-30"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pb-0 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-white space-y-8 animate-fade-in">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
              <Sparkles size={18} className="text-[#0b53b4]" />
              <span className="text-sm font-medium">Mobilidade Sustentável</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Conduzindo o futuro da{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#0b53b4]">
                mobilidade
              </span>
            </h1>

            <p className="text-xl text-gray-200 leading-relaxed max-w-xl">
              Aluguel de veículos elétricos, carros a combustão, vans furgão e soluções logísticas completas.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#frota"
                className="group bg-white text-[#09264d] px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all duration-300 flex items-center justify-center space-x-2 hover:shadow-2xl hover:scale-105"
              >
                <span>Conheça nossa frota</span>
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </a>
              <a
                href={getWhatsAppLink('general')}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-[#09264d] transition-all duration-300 hover:shadow-2xl hover:scale-105 text-center"
              >
                Solicitar orçamento
              </a>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://i.ibb.co/bMRKGC1M/w24mroxqojmh8gsxdzg8.webp"
              alt="Frota Global X"
              className="rounded-3xl w-full h-auto transform hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-b from-transparent to-white"></div>
    </section>
  );
}
