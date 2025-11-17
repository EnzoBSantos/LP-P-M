import React, { useState } from 'react';
import AccordionItem from './AccordionItem';

const guaranteeSealBase64 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

const GuaranteeFaqSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-gray-900/50">
      <div className="max-w-4xl mx-auto px-6">
        {/* Guarantee */}
        <div className="text-center mb-16">
          <h2 className="font-bebas text-4xl md:text-5xl text-white tracking-wide">
            GARANTIA DO GUERREIRO + FAQ
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mt-4 mb-6"></div>
          <div className="flex justify-center items-center gap-4 max-w-lg mx-auto bg-black p-6 border border-gray-700">
            <img src={guaranteeSealBase64} alt="Selo de garantia de 7 dias" className="w-24 h-24" />
            <div>
              <h3 className="font-bold text-xl text-white">Garantia Incondicional de 7 Dias</h3>
              <p className="text-gray-400 mt-2">
                Seu risco é zero. Se por qualquer motivo você não estiver satisfeito com o programa nos primeiros 7 dias, basta pedir o reembolso e devolveremos 100% do seu dinheiro. Sem perguntas, sem burocracia.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <h3 className="font-bebas text-3xl text-center text-white tracking-wide mb-6">Dúvidas Frequentes</h3>
          <div className="space-y-4">
            <AccordionItem title="O processo é 100% anônimo?">
              <p className="text-gray-300">
                Absolutamente. Sua privacidade é nossa prioridade máxima. Ninguém saberá que você adquiriu o programa. A compra é discreta e o acesso é totalmente confidencial.
              </p>
            </AccordionItem>
            <AccordionItem title="Preciso de muita força de vontade para conseguir?">
              <p className="text-gray-300">
                Não. O método foi desenhado exatamente para quem sente que a força de vontade falha. Ele se baseia em criar um sistema e seguir um passo a passo diário, que constrói a disciplina gradualmente, sem depender de picos de motivação.
              </p>
            </AccordionItem>
            <AccordionItem title="E se eu já tentei parar várias vezes e falhei?">
              <p className="text-gray-300">
                Este programa é para você. Falhas anteriores acontecem por falta de um método claro e por tentar lutar contra a química do cérebro sem as ferramentas certas. O Reboot 28 Dias te dá essas ferramentas para que, desta vez, o resultado seja diferente e definitivo.
              </p>
            </AccordionItem>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GuaranteeFaqSection;