
import React from 'react';

export const FacilitySection: React.FC = () => {
  // 이미지 로딩 실패 시 호출되는 핸들러
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    // 대체용 범용 산업/식품 이미지
    target.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fm=jpg&fit=crop&q=60&w=800";
  };

  return (
    <section className="py-24 bg-white" id="facilities">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold mb-6">최첨단 위생 및 생산 시설</h2>
          <p className="text-gray-600">
            씨밀레에프에스는 철저한 HACCP 위생관리로 걱정 없이 드실 수 있는 건강한 제품을 생산합니다.
            자체 냉장 물류장 및 자동화 포장 설비를 통해 신선도를 극대화합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 1. 자체 콜드체인 물류 */}
          <div className="relative group overflow-hidden rounded-2xl h-80 shadow-lg bg-gray-100">
            <img 
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fm=jpg&fit=crop&q=70&w=600" 
              alt="Cold Chain Logistics Truck" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              onError={handleImageError}
              loading="lazy"
              crossOrigin="anonymous"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors flex flex-col justify-end p-8 text-white">
              <h4 className="text-xl font-bold font-roboto">자체 콜드체인 물류</h4>
              <p className="text-sm opacity-80 mt-2">1층 입출고 냉장고 및 온도관리 컨트롤 시스템</p>
            </div>
          </div>
          
          {/* 2. 자동화 포장 설비 */}
          <div className="relative group overflow-hidden rounded-2xl h-80 shadow-lg bg-gray-100">
            <img 
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fm=jpg&fit=crop&q=70&w=600" 
              alt="Industrial Packaging Machinery" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              onError={handleImageError}
              loading="lazy"
              crossOrigin="anonymous"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors flex flex-col justify-end p-8 text-white">
              <h4 className="text-xl font-bold font-roboto">자동화 포장 설비</h4>
              <p className="text-sm opacity-80 mt-2">로터리 포장기, 조합 계량기 등 스마트 생산 라인</p>
            </div>
          </div>
          
          {/* 3. 철저한 이물 검출 */}
          <div className="relative group overflow-hidden rounded-2xl h-80 shadow-lg bg-gray-100">
            <img 
              src="https://images.unsplash.com/photo-1579154273821-4a15998f5197?auto=format&fm=jpg&fit=crop&q=70&w=600" 
              alt="Quality Control Laboratory Personnel" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              onError={handleImageError}
              loading="lazy"
              crossOrigin="anonymous"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors flex flex-col justify-end p-8 text-white">
              <h4 className="text-xl font-bold font-roboto">철저한 이물 검출</h4>
              <p className="text-sm opacity-80 mt-2">금속 검출기 및 주기적인 수질/잔류농약 검사</p>
            </div>
          </div>
        </div>
        
        <div className="mt-16 bg-primary rounded-[3rem] p-12 text-white flex flex-col md:flex-row items-center justify-between shadow-xl">
          <div className="md:w-2/3 mb-8 md:mb-0">
            <h3 className="text-3xl font-bold mb-4">HACCP 위생 관리의 12원칙 준수</h3>
            <p className="text-lg opacity-90">
              입고 단계부터 가공, 배송까지 이어지는 촘촘한 안전망으로 식자재의 위생을 100% 보장합니다.
            </p>
          </div>
          <div className="flex space-x-4">
            <div className="bg-white/10 p-6 rounded-2xl backdrop-blur text-center w-32 border border-white/20">
                <span className="block text-3xl font-bold font-roboto">30+</span>
                <span className="text-xs uppercase font-roboto">Years Exp</span>
            </div>
            <div className="bg-[#FFD700] p-6 rounded-2xl text-center w-32 text-gray-900 shadow-lg">
                <span className="block text-3xl font-bold font-roboto">HACCP</span>
                <span className="text-xs uppercase font-roboto">Certified</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
