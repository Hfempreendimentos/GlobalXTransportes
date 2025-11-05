import { ArrowLeft } from 'lucide-react';
import { useEffect } from 'react';

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0">
              <img
                src="https://i.ibb.co/M3dXFX9/Logo-png-4.png"
                alt="Global X Transportes"
                className="h-12 w-auto"
              />
            </div>
            <a
              href="/"
              className="flex items-center space-x-2 text-[#0b53b4] hover:text-[#09264d] transition-colors duration-200 font-medium"
            >
              <ArrowLeft size={20} />
              <span>Voltar ao início</span>
            </a>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <h1 className="text-4xl md:text-5xl font-bold text-[#09264d] mb-8">
          Política de Privacidade
        </h1>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-[#09264d] mb-4">1. Introdução</h2>
            <p>
              A Global X Transportes respeita a privacidade de seus clientes e está comprometida em proteger
              as informações pessoais que você compartilha conosco. Esta Política de Privacidade descreve
              como coletamos, usamos e protegemos suas informações.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#09264d] mb-4">2. Informações que Coletamos</h2>
            <p className="mb-3">Coletamos as seguintes informações:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Nome completo e documentos de identificação (RG, CPF, CNH)</li>
              <li>Endereço residencial e comercial</li>
              <li>Telefone e e-mail para contato</li>
              <li>Informações de pagamento e cartão de crédito</li>
              <li>Dados de uso dos veículos locados</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#09264d] mb-4">3. Como Usamos suas Informações</h2>
            <p className="mb-3">Utilizamos suas informações para:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Processar suas solicitações de locação de veículos</li>
              <li>Gerenciar contratos e pagamentos</li>
              <li>Comunicar atualizações sobre seus serviços</li>
              <li>Melhorar nossos serviços e experiência do cliente</li>
              <li>Cumprir obrigações legais e regulatórias</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#09264d] mb-4">4. Proteção de Dados</h2>
            <p>
              Implementamos medidas de segurança técnicas e organizacionais apropriadas para proteger suas
              informações pessoais contra acesso não autorizado, alteração, divulgação ou destruição.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#09264d] mb-4">5. Compartilhamento de Informações</h2>
            <p>
              Não vendemos, comercializamos ou transferimos suas informações pessoais para terceiros, exceto
              quando necessário para fornecer nossos serviços, cumprir a lei ou proteger nossos direitos.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#09264d] mb-4">6. Seus Direitos</h2>
            <p className="mb-3">Você tem o direito de:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Acessar suas informações pessoais</li>
              <li>Corrigir dados incorretos ou incompletos</li>
              <li>Solicitar a exclusão de suas informações</li>
              <li>Opor-se ao processamento de seus dados</li>
              <li>Solicitar a portabilidade de seus dados</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#09264d] mb-4">7. Retenção de Dados</h2>
            <p>
              Mantemos suas informações pessoais apenas pelo tempo necessário para cumprir os propósitos
              descritos nesta política, a menos que um período de retenção mais longo seja exigido ou
              permitido por lei.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#09264d] mb-4">8. Alterações nesta Política</h2>
            <p>
              Podemos atualizar esta Política de Privacidade periodicamente. Notificaremos você sobre
              quaisquer alterações publicando a nova política nesta página e atualizando a data de
              "última atualização".
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#09264d] mb-4">9. Contato</h2>
            <p>
              Se você tiver dúvidas sobre esta Política de Privacidade ou sobre como tratamos suas
              informações pessoais, entre em contato conosco:
            </p>
            <div className="mt-4 space-y-2">
              <p>
                <strong>E-mail:</strong>{' '}
                <a href="mailto:globalxsolution25@gmail.com" className="text-[#0b53b4] hover:underline">
                  globalxsolution25@gmail.com
                </a>
              </p>
              <p>
                <strong>Telefone:</strong>{' '}
                <a href="tel:+5511970592689" className="text-[#0b53b4] hover:underline">
                  +55 (11) 97059-2689
                </a>
              </p>
            </div>
          </section>

          <div className="pt-8 border-t border-gray-200 text-sm text-gray-500">
            <p>Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
