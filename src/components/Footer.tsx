import { Mail, Phone, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contato" className="bg-gradient-to-b from-[#09264d] to-[#051e3a] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 mb-10 md:mb-20">
          <div className="space-y-8">
            <div className="bg-white rounded-lg p-2 w-fit">
              <img
                src="https://i.ibb.co/M3dXFX9/Logo-png-4.png"
                alt="Global X Transportes"
                className="h-14 w-auto"
              />
            </div>
            <p className="text-gray-400 leading-relaxed max-w-md text-lg">
              Conduzindo o futuro da mobilidade com soluções sustentáveis e eficientes para transporte.
            </p>

            <div className="space-y-4">
              <div className="flex items-center space-x-4 group">
                <div className="w-12 h-12 bg-[#0b53b4]/20 rounded-lg flex items-center justify-center group-hover:bg-[#0b53b4] transition-all duration-300">
                  <Mail size={20} className="text-[#0b53b4] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Email</p>
                  <a href="mailto:globalxsolution25@gmail.com" className="text-white hover:text-[#0b53b4] transition-colors font-semibold">
                    globalxsolution25@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4 group">
                <div className="w-12 h-12 bg-[#0b53b4]/20 rounded-lg flex items-center justify-center group-hover:bg-[#0b53b4] transition-all duration-300">
                  <Phone size={20} className="text-[#0b53b4] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Telefone</p>
                  <a href="tel:+5511970592689" className="text-white hover:text-[#0b53b4] transition-colors font-semibold">
                    +55 (11) 97059-2689
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Legal</h3>
            <ul className="space-y-3">
              <li>
                <a href="/politica-privacidade" className="text-gray-400 hover:text-[#0b53b4] transition-colors duration-200 font-medium">
                  Política de privacidade
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700/50 pt-12">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            <p className="text-gray-400 text-sm font-medium">
              © {new Date().getFullYear()} Global X Transportes. Todos os direitos reservados.
            </p>

            <div className="flex items-center space-x-3">
              <a
                href="https://www.instagram.com/Globalxsolution"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-11 h-11 bg-[#0b53b4]/20 rounded-lg flex items-center justify-center hover:bg-[#0b53b4] transition-all duration-300 hover:scale-110"
              >
                <Instagram size={20} className="text-[#0b53b4] hover:text-white" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
