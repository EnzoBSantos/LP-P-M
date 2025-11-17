
import React from 'react';

const AuthorSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-gray-900/50">
      <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10">
        <div className="md:w-1/3 flex-shrink-0">
          <img 
            src="https://i.ibb.co/L519V3B/image.png" 
            alt="Autor do método Reboot 28 Dias"
            className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover mx-auto border-4 border-red-600 shadow-lg shadow-red-900/50"
          />
        </div>
        <div className="md:w-2/3 text-center md:text-left">
          <h2 className="font-bebas text-4xl md:text-5xl text-white tracking-wide">
            Quem sou eu
          </h2>
          <div className="w-20 h-1 bg-red-600 my-4 mx-auto md:mx-0"></div>
          <p className="text-lg text-gray-300 leading-relaxed">
            Sou um médico especialista dedicado a ajudar homens a se libertarem do vício em pornografia. Após anos de estudo e prática clínica, testemunhando inúmeros casos de vidas impactadas, desenvolvi o método Reboot 28 Dias. Este programa não é apenas uma teoria; é um plano de batalha prático e cientificamente embasado, criado para resgatar sua masculinidade, seu foco e sua liberdade. Minha missão é oferecer a você as armas certas para vencer esta guerra e retomar o controle definitivo da sua vida.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AuthorSection;
