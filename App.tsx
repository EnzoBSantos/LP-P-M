
import React from 'react';
import Header from './components/Header';
import ProblemSection from './components/ProblemSection';
import ArmorySection from './components/ArmorySection';
import AuthorSection from './components/AuthorSection';
import MethodSection from './components/MethodSection';
import TestimonialsSection from './components/TestimonialsSection';
import PricingSection from './components/PricingSection';
import GuaranteeFaqSection from './components/GuaranteeFaqSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-black text-white antialiased">
      <Header />
      <main>
        <ProblemSection />
        <ArmorySection />
        <AuthorSection />
        <MethodSection />
        <TestimonialsSection />
        <PricingSection />
        <GuaranteeFaqSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
