
import React from 'react';

const ProblemSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-black">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="font-bebas text-4xl md:text-6xl text-white tracking-wide">
          Você não nasceu para ser <span className="text-red-600">escravo</span> de um vício.
        </h2>
        <div className="w-24 h-1 bg-red-600 mx-auto my-6"></div>
        <p className="text-lg text-gray-300 leading-relaxed space-y-4">
          <span>A pornografia está drenando sua energia, seu foco e sua capacidade de sentir prazer real. E não é culpa sua — ninguém te ensinou como funciona esse vício.</span>
          <br/><br/>
          <span>A pornografia altera seu cérebro, sequestra sua dopamina, destrói sua motivação e te faz acreditar que “é só um hábito”. Não é. É um vício químico. E vícios não se vencem com força de vontade. Se vencem com método. Com passos claros. Com orientação diária.</span>
          <br/><br/>
          <span className="font-bold text-white">A boa notícia? Os danos são totalmente reversíveis — se você agir agora.</span>
          <br/><br/>
          <span>O Reboot 28 Dias existe para isso: Guiar você dia após dia até recuperar seu foco, sua libido, sua energia e o controle da sua vida. Você não está sozinho. E você não precisa continuar preso nesse ciclo.</span>
          <br/><br/>
          <span className="font-bebas text-2xl text-red-500 tracking-wider">Quando você muda o cérebro, você muda tudo.</span>
        </p>
      </div>
    </section>
  );
};

export default ProblemSection;
