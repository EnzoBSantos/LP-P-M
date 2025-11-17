import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="relative bg-black text-center py-20 md:py-32 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-900/40 to-black"></div>
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black to-transparent"></div>
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12">
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="font-bebas text-5xl md:text-7xl lg:text-8xl tracking-wider text-red-600 drop-shadow-[0_2px_2px_rgba(0,0,0,0.7)]">
            Reboot 28 Dias
          </h1>
          <h2 className="text-xl md:text-2xl mt-2 text-gray-200 drop-shadow-[0_1px_1px_rgba(0,0,0,0.5)]">
            O Método Científico Para Sair da Pornografia Definitivamente
          </h2>
          <p className="mt-6 text-gray-300">
            Como colocar um fim na pornografia em apenas 28 dias seguindo um passo a passo diário baseado em ciência, neurodopamina e exercícios de controle dos gatilhos — mesmo que você já tenha falhado várias vezes.
          </p>
          <a href="#pricing" className="mt-8 inline-block font-bebas text-2xl bg-red-600 text-white py-4 px-12 tracking-widest hover:bg-red-700 transition-transform transform hover:scale-105 shadow-lg shadow-red-600/30">
            ENTRAR NA GUERRA
          </a>
        </div>
        <div className="md:w-1/2 mt-8 md:mt-0">
          <img src="https://i.ibb.co/QcY91V8/hero-image.png" alt="Homem acorrentado em frente a um laptop, simbolizando a luta contra o vício em pornografia" className="drop-shadow-[0_5px_15px_rgba(220,38,38,0.3)]" />
        </div>
      </div>
    </header>
  );
};

export default Header;