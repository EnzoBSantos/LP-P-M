
import React from 'react';
import ShieldIcon from './icons/ShieldIcon';
import SwordIcon from './icons/SwordIcon';
import BookIcon from './icons/BookIcon';

const ArmoryItem: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="border-2 border-red-600 p-6 flex flex-col items-center text-center bg-gray-900/20 transition-all duration-300 hover:bg-red-600/20 hover:border-red-500 hover:scale-105">
    <div className="w-16 h-16 text-red-500 mb-4">{icon}</div>
    <h3 className="font-bebas text-2xl text-white tracking-wider">{title}</h3>
    <p className="text-gray-400 mt-2">{description}</p>
  </div>
);

const ArmorySection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-black">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-bebas text-4xl md:text-6xl text-white tracking-wide">
            O Armamento
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mt-4"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ArmoryItem 
            icon={<ShieldIcon />}
            title="Disciplina Inquebrável"
            description="Resultados diários, metas claras e responsabilidade para construir uma rotina à prova de falhas."
          />
          <ArmoryItem 
            icon={<SwordIcon />}
            title="Mentalidade de Guerra"
            description="Fortaleça seu psicológico com técnicas de controle para dominar seus impulsos e vencer os gatilhos."
          />
          <ArmoryItem 
            icon={<BookIcon />}
            title="Irmandade de Elite"
            description="Conecte-se com homens que lutam a mesma guerra, compartilhando estratégias e apoio mútuo."
          />
        </div>
      </div>
    </section>
  );
};

export default ArmorySection;
