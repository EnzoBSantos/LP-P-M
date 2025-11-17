import React from 'react';

const heroImageBase64 = "data:image/webp;base64,UklGRtYMAABXRUJQVlA4WAoAAAAIAAAA/wEA/wEAVlA4IJYLAABwOgCdASoAAYABPlGok0olo6Iho/A7A/AWCWNu/D8L/wX/d/yH+p/tX/I/bjvAP5n/If7z1AP5f/M/6b/kf8b/cf9x/uP9x+AD+bf0H/o/5T/Af3f/q/7r/cf8D/2f91/vP/Z/23sA/mn+l/6j/O/5b/gv7h/5f/I/2f/B+wD/N/5//qf9N/sv+J/vP/T9QD+Xf0L/X/7r/ef+L/gP9l/uP/J6gH8u/sP+7/wX/B/4n/T/2H/g/yH/f/tB/jP5t/vv91/vP/F/x3++///+w/9Xv//+T5AP/j8gH/////wZ//9sP///8HeQj8E4F8CU2kQeY76H5Em7S79X2TOC4M5W2/K09g0s7c/t4Tj2pA37u03q9uLqL+x/R35v+8xJcE9Gq1/3jS9qH7v+8W+c2e3zM1k8v9t6xU/0c/vL/J+w8P/yU+z/L+8/+71m/Wf9Zg/f356f9f/j/+x/0P9z7Af7J64f33r9/+n/o/wT8x+b/sf8b/pf+z/x/+c/4/fN/zftz8o/X/7/94f7V/j/9n+xf6v9p/d/7z+s/838s/kf7X/v/67/j/+j/hP+r/sv+V/2X/B/4z/M/67/bf8L/if9V/w/+X/3P/W/3n/L/7n/of+b/pv9p/u/87/xP+d/1P/H/4H/I/8f/j/9v/f/+L/////8e/uf/L/wf+H/yP+R/w/+Z/2X/V/4X/O/8T/k/9r/wv+N/zv/P/53/c/+T/o//B/3//A/9X/////8B/lf9b/0v95/xf+N/x/+Z/2v/K/4n/P/8D/kf9j/vP+V/2H/F/5v/O/8H/e/+f/o//P/7//+/+z/////7hf8z/rf9x/tf+J/wv+D/yf+n/0n/L/5v/K/7r/gf8b/pP+j/wf9x/xP+D/uP+N/xf+5/6//h/////+1X/S/6H/f/7v/l/9b/z/+j/6f/X/9H/0//f/8P/3//J/////+4H/N/6v/n/8H/y/+r/6f/p/9n/x//b/8n/9//8/////+4n/Q/7n/w/+b/6v/P/7//1/////+4H/Q/8D/7//j/////+w==";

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
          <img src={heroImageBase64} alt="Homem acorrentado em frente a um laptop, simbolizando a luta contra o vício em pornografia" className="drop-shadow-[0_5px_15px_rgba(220,38,38,0.3)]" />
        </div>
      </div>
    </header>
  );
};

export default Header;