import { Plus, Minus, HelpCircle } from 'lucide-react';
import { useState } from 'react';
import { getWhatsAppLink } from '../utils/whatsapp';

const faqs = [
  {
    question: 'Quais documentos preciso para alugar um veículo?',
    answer:
      'Para alugar um veículo, você precisará apresentar CNH válida, documento de identidade (RG ou CPF), comprovante de residência atualizado e cartão de crédito para caução.',
  },
  {
    question: 'Há limite de quilometragem?',
    answer:
      'Oferecemos planos com quilometragem livre e também planos com franquia específica. Tudo depende do pacote escolhido e das suas necessidades de uso.',
  },
  {
    question: 'Vocês oferecem plano corporativo?',
    answer:
      'Sim! Temos planos especiais para empresas com condições diferenciadas, gestão de frota e relatórios de uso. Entre em contato para conhecer nossas soluções corporativas.',
  },
  {
    question: 'Posso alugar por períodos curtos?',
    answer:
      'Sim, oferecemos locação por diária, semanal, mensal e até contratos de longo prazo. Você escolhe o período que melhor atende suas necessidades.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-[#0b53b4]/10 px-4 py-2 rounded-full">
            <HelpCircle size={18} className="text-[#0b53b4]" />
            <span className="text-sm font-semibold text-[#0b53b4]">Dúvidas Frequentes</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-[#09264d]">
            Ficou com dúvidas?
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-[#f5f5f5] rounded-2xl overflow-hidden border border-gray-200 hover:border-[#0b53b4] transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-100 transition-colors duration-200"
              >
                <h3 className="text-lg font-bold text-[#09264d] pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0 w-8 h-8 bg-[#0b53b4] rounded-lg flex items-center justify-center">
                  {openIndex === index ? (
                    <Minus size={20} className="text-white" />
                  ) : (
                    <Plus size={20} className="text-white" />
                  )}
                </div>
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-6">Ainda tem dúvidas? Entre em contato conosco!</p>
          <a
            href={getWhatsAppLink('general')}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#0b53b4] text-white px-8 py-4 rounded-lg font-bold hover:bg-[#0d5ec9] transition-all duration-300 hover:shadow-xl inline-flex items-center space-x-2"
          >
            <span>Falar com especialista</span>
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
