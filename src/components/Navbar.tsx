import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getWhatsAppLink } from '../utils/whatsapp';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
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

          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#home"
              className="text-[#09264d] hover:text-[#0b53b4] transition-colors duration-200 font-medium"
            >
              Início
            </a>
            <a
              href="#frota"
              className="text-[#09264d] hover:text-[#0b53b4] transition-colors duration-200 font-medium"
            >
              Frota
            </a>
            <a
              href="#vantagens"
              className="text-[#09264d] hover:text-[#0b53b4] transition-colors duration-200 font-medium"
            >
              Vantagens
            </a>
            <a
              href="#logistica"
              className="text-[#09264d] hover:text-[#0b53b4] transition-colors duration-200 font-medium"
            >
              Logística
            </a>
            <a
              href="#contato"
              className="text-[#09264d] hover:text-[#0b53b4] transition-colors duration-200 font-medium"
            >
              Contato
            </a>
            <a
              href={getWhatsAppLink('general')}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0b53b4] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#0d5ec9] transition-all duration-200 hover:shadow-lg"
            >
              Solicitar Orçamento
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-[#09264d] p-2"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 pt-2 pb-4 space-y-3">
            <a
              href="#home"
              className="block text-[#09264d] hover:text-[#0b53b4] transition-colors py-2 font-medium"
            >
              Início
            </a>
            <a
              href="#frota"
              className="block text-[#09264d] hover:text-[#0b53b4] transition-colors py-2 font-medium"
            >
              Frota
            </a>
            <a
              href="#vantagens"
              className="block text-[#09264d] hover:text-[#0b53b4] transition-colors py-2 font-medium"
            >
              Vantagens
            </a>
            <a
              href="#logistica"
              className="block text-[#09264d] hover:text-[#0b53b4] transition-colors py-2 font-medium"
            >
              Logística
            </a>
            <a
              href="#contato"
              className="block text-[#09264d] hover:text-[#0b53b4] transition-colors py-2 font-medium"
            >
              Contato
            </a>
            <a
              href={getWhatsAppLink('general')}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center w-full bg-[#0b53b4] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#0d5ec9] transition-all duration-200 mt-2"
            >
              Solicitar Orçamento
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
