const WHATSAPP_NUMBER = '5511970592689';

export const whatsappMessages = {
  general: 'Olá! Gostaria de solicitar um orçamento.',
  combustao: 'Olá! Tenho interesse em alugar um carro a combustão. Gostaria de mais informações.',
  eletrico: 'Olá! Tenho interesse em alugar um carro elétrico. Gostaria de mais informações.',
  vans: 'Olá! Tenho interesse em alugar vans ou furgões. Gostaria de mais informações.',
  logistica: 'Olá! Tenho interesse nos serviços de coleta de containers e logística internacional. Gostaria de mais informações.',
  frota: 'Olá! Gostaria de conhecer melhor a frota de veículos disponíveis.',
  cotacaoEletrica: 'Olá! Gostaria de solicitar uma cotação para veículos elétricos.',
  logisticaInternacional: 'Olá! Gostaria de saber mais sobre os serviços de logística internacional.',
  parceria: 'Olá! Tenho interesse em ser um parceiro Global X. Gostaria de mais informações.',
};

export const getWhatsAppLink = (messageType: keyof typeof whatsappMessages): string => {
  const message = whatsappMessages[messageType];
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};
