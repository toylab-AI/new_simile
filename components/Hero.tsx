
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center overflow-hidden" id="about-us">
      {/* Background Image - Optimized for performance and reliability */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=75&w=1600&auto=format&fm=jpg&fit=crop" 
          alt="Agricultural Field" 
          className="w-full h-full object-cover brightness-[0.7]"
          loading="eager"
          decoding="async"
        />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <h2 className="text-white text-lg font-bold uppercase tracking-[0.2em] mb-4">
            Nourishing Communities
          </h2>
          <h1 className="text-white text-5xl md:text-7xl font-bold leading-tight mb-8">
            Global Quality,<br />
            Eco-Friendly <br />
            <span className="text-[#FFD700]">Supply Chain</span>
          </h1>
          <p className="text-white text-xl md:text-2xl leading-relaxed mb-10 opacity-90 font-light">
            신선하고 건강한 식재료를 누구든지 신선하게 드실 수 있도록 씨밀레에프에스는 유통과정의 안전과 제품 품질을 최우선으로 생각합니다.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-[#FFD700] text-gray-900 px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform">
              See Our Impact
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-gray-900 transition-all">
              Our Products
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 border-2 border-white rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-white rounded-full"></div>
        </div>
      </div>
    </section>
  );
};
