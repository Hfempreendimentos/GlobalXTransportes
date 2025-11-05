import { Search, MessageSquare, Key } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Escolha o modelo',
    description: 'Envie sua solicitação online com o veículo desejado.',
  },
  {
    number: '02',
    icon: MessageSquare,
    title: 'Receba sua proposta',
    description: 'Nossa equipe entrará em contato com uma proposta personalizada.',
  },
  {
    number: '03',
    icon: Key,
    title: 'Retire seu veículo',
    description: 'Comece a rodar com segurança e eficiência.',
  },
];

export default function HowToRent() {
  return (
    <section className="py-12 md:py-24 bg-[#f5f5f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-[#09264d]">
            Como alugar seu veículo com a Global X
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          <div className="hidden md:block absolute top-1/3 left-0 right-0 h-1 bg-gradient-to-r from-[#0b53b4] via-[#0b53b4] to-[#0b53b4] opacity-20"></div>

          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-white rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                <div className="flex flex-col items-center text-center space-y-6">
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-to-br from-[#0b53b4] to-[#09264d] rounded-2xl flex items-center justify-center shadow-lg">
                      <step.icon size={36} className="text-white" />
                    </div>
                    <div className="absolute -top-3 -right-3 w-12 h-12 bg-[#09264d] rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {step.number}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-[#09264d]">
                    {step.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
