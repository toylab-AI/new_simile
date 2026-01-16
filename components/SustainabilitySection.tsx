
import React from 'react';

export const SustainabilitySection: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50" id="sustainability">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fm=jpg&fit=crop&q=70&w=800" 
                alt="Fresh Green Asparagus Bundle" 
                className="rounded-2xl shadow-2xl z-10 relative w-full h-[450px] object-cover"
                loading="lazy"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://images.unsplash.com/photo-1467453272184-d55732e70524?auto=format&fm=jpg&fit=crop&q=60&w=800";
                }}
                crossOrigin="anonymous"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary rounded-2xl -z-0"></div>
            </div>
          </div>
          
          <div className="md:w-1/2">
            <h3 className="text-primary font-bold uppercase tracking-widest mb-4">Our Commitment</h3>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Global & Eco-Friendly Supply Chain</h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              씨밀레에프에스는 한국을 넘어 글로벌 시장으로 뻗어나가는 농산물 유통 전문 기업입니다. 
              베트남과 태국의 최적화된 산지로부터 아스파라거스를 직접 재배 및 수입하며, 
              친환경적인 물류 시스템을 통해 전 세계의 건강한 에너지를 고객의 식탁으로 전달합니다.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { title: "Global Sourcing", desc: "태국, 베트남 등 글로벌 네트워크 구축" },
                { title: "Eco-Logistics", desc: "자체 콜드체인 시스템을 통한 탄소 절감" },
                { title: "Certified Quality", desc: "HACCP 및 친환경 농산물 인증" },
                { title: "Social Impact", desc: "농가와의 상생 및 안정적인 수급" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start space-x-3">
                  <div className="mt-1 w-5 h-5 bg-primary rounded-full flex-shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-gray-900">{item.title}</h4>
                    <p className="text-gray-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
