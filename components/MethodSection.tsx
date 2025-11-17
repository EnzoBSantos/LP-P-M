import React from 'react';

const CheckmarkIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const productMockupBase64 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";


const MethodSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-black">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="font-bebas text-4xl md:text-6xl text-white tracking-wide">
            O plano que <span className="text-red-600">finalmente</span> tira você da pornografia
          </h2>
          <p className="mt-4 text-lg text-gray-300">
            De forma clara, prática e impossível de ignorar. Imagine ter nas mãos um método que não depende de força de vontade, não depende de motivação, e não te deixa sozinho no escuro. Um passo a passo diário, direto, simples e feito para quem já tentou de tudo e sempre voltou para o vício.
          </p>
        </div>

        <div className="my-12 md:my-16 flex justify-center">
            <img src={productMockupBase64} alt="Mockup do produto Reboot 28 Dias" className="rounded-lg shadow-2xl border-2 border-red-700/50" />
        </div>

        <div className="text-center max-w-4xl mx-auto">
          <p className="text-lg text-gray-300 mb-8">
            O Reboot 28 Dias vai transformar você em alguém que controla a própria mente, não alguém controlado pelo prazer instantâneo. Você vai seguir um protocolo baseado em ciência, psicologia comportamental e nos métodos usados pelos maiores movimentos anti-pornografia do mundo. Nada de achismo. Nada de conversa fiada. Essa é a estrada clara para quem realmente quer parar — e parar para sempre.
          </p>
          <h3 className="font-bebas text-3xl text-white tracking-wider">E quando você seguir o Reboot 28 Dias…</h3>
          
          <ul className="mt-6 space-y-4 max-w-md mx-auto text-left">
            <li className="flex items-center text-lg text-gray-200">
              <CheckmarkIcon /><span className="ml-3">Você será alguém que domina seus impulsos;</span>
            </li>
            <li className="flex items-center text-lg text-gray-200">
              <CheckmarkIcon /><span className="ml-3">Você será alguém que volta a sentir prazer na vida real;</span>
            </li>
            <li className="flex items-center text-lg text-gray-200">
              <CheckmarkIcon /><span className="ml-3">Você será alguém que recupera sua energia, libido e foco;</span>
            </li>
             <li className="flex items-center text-lg text-red-500 font-bold">
              <CheckmarkIcon /><span className="ml-3">E, finalmente… você será LIVRE.</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default MethodSection;