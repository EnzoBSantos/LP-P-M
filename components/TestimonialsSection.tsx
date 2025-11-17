import React from 'react';

const TestimonialCard: React.FC<{ name: string; age: number; text: string; imgSrc: string }> = ({ name, age, text, imgSrc }) => (
  <div className="bg-gray-900/50 border border-gray-700 p-6">
    <p className="text-gray-300 italic">"{text}"</p>
    <div className="flex items-center mt-4">
      <img src={imgSrc} alt={name} className="w-12 h-12 rounded-full object-cover" />
      <div className="ml-4">
        <p className="font-bold text-white">{name}, {age}</p>
      </div>
    </div>
  </div>
);

const testimonialGoncalo = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";
const testimonialRaul = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";
const testimonialMarcos = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-gray-900/50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-bebas text-4xl md:text-6xl text-white tracking-wide">
            O que os guerreiros dizem
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mt-4"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <TestimonialCard 
            name="Gonçalo"
            age={32}
            text="Tô a dias sem. Mais energia, mais foco."
            imgSrc={testimonialGoncalo}
          />
          <TestimonialCard 
            name="Raul"
            age={37}
            text="Isso é uma amarga verdade. Só quem está dentro sabe como é."
            imgSrc={testimonialRaul}
          />
          <TestimonialCard 
            name="Marcos"
            age={29}
            text="Recuperei a conexão com minha esposa. Parecia impossível, mas o método funciona."
            imgSrc={testimonialMarcos}
          />
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;