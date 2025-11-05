import { Ship } from 'lucide-react';
import { getWhatsAppLink } from '../utils/whatsapp';

export default function ImportExport() {
  return (
    <section id="logistica" className="py-12 md:py-24 bg-[#f5f5f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
          <div className="relative order-2 lg:order-1">
            <img
              src="https://i.ibb.co/3KSwxnp/Historia-do-Porto-de-Santos-e-do-transporte-de-containers.jpg"
              alt="Porto de Containers"
              className="rounded-3xl w-full h-auto object-cover shadow-2xl"
            />
          </div>

          <div className="space-y-8 order-1 lg:order-2">
            <div className="inline-flex items-center space-x-2 bg-[#0b53b4]/10 px-4 py-2 rounded-full">
              <Ship size={18} className="text-[#0b53b4]" />
              <span className="text-sm font-semibold text-[#0b53b4]">Logística Global</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-[#09264d] leading-tight">
              Conectamos empresas ao mundo
            </h2>

            <p className="text-xl text-gray-600 leading-relaxed">
              A Global X também atua na importação e exportação de veículos e equipamentos logísticos,
              além de realizar coleta de containers em portos de todo o país.
            </p>

            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-[#0b53b4] rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-bold text-sm">✓</span>
                </div>
                <p className="text-gray-700">
                  Gestão completa de documentação e processos alfandegários
                </p>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-[#0b53b4] rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-bold text-sm">✓</span>
                </div>
                <p className="text-gray-700">
                  Rastreamento em tempo real de suas cargas internacionais
                </p>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-[#0b53b4] rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-bold text-sm">✓</span>
                </div>
                <p className="text-gray-700">
                  Parceria com os principais portos do país
                </p>
              </div>
            </div>

            <a
              href={getWhatsAppLink('logisticaInternacional')}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#09264d] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#0b53b4] transition-all duration-300 hover:shadow-xl hover:scale-105 inline-flex items-center space-x-2"
            >
              <span>Saiba mais sobre logística internacional</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
