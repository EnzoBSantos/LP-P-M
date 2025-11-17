
import React from 'react';

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 flex-shrink-0 text-red-500" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
);

const PricingSection: React.FC = () => {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-black">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-gray-900 border-2 border-red-600 shadow-lg shadow-red-900/40 p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div>
              <h2 className="font-bebas text-4xl text-white tracking-wider">Você vai levar:</h2>
              <ul className="mt-6 space-y-3 text-gray-300">
                <li className="flex items-center"><CheckIcon /> Plano Reboot 28 Dias (com exercícios diários)</li>
                <li className="flex items-center"><CheckIcon /> Diagnóstico inicial para entender seu nível</li>
                <li className="flex items-center"><CheckIcon /> Técnicas validadas para controlar impulsos</li>
                <li className="flex items-center"><CheckIcon /> Estratégias de dopamina para motivação</li>
                <li className="flex items-center"><CheckIcon /> Checklists semanais de progresso</li>
                <li className="flex items-center"><CheckIcon /> Ferramentas para zerar gatilhos</li>
                <li className="flex items-center"><CheckIcon /> Acesso imediato no seu celular ou computador</li>
              </ul>
            </div>
            <div className="text-center bg-black p-8 border border-gray-700 flex flex-col justify-center">
              <p className="text-gray-400">Pagamento único, acesso vitalício.</p>
              <p className="font-bebas text-8xl md:text-9xl text-red-600 my-2">R$ 29<span className="text-5xl md:text-6xl align-top">,90</span></p>
              <a href="#" className="mt-4 w-full font-bebas text-2xl bg-red-600 text-white py-4 px-10 tracking-widest hover:bg-red-700 transition-transform transform hover:scale-105 shadow-lg shadow-red-600/30">
                GARANTIR MINHA VAGA
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
