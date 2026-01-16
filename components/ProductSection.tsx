
import React, { useRef } from 'react';

const products = [
  {
    id: 1,
    name: "프레쉬 샐러드 믹스",
    desc: "매일 3000개 이상의 일일 생산량을 자랑하는 신선 샐러드",
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=60&w=600&auto=format&fm=jpg&fit=crop",
    tags: ["HACCP", "Daily Fresh"]
  },
  {
    id: 2,
    name: "프리미엄 아스파라거스",
    desc: "베트남, 태국 직영 산지에서 수확한 글로벌 퀄리티 아스파라거스",
    img: "https://images.unsplash.com/photo-1515471209610-dae1c92d81fe?q=60&w=600&auto=format&fm=jpg&fit=crop",
    tags: ["Global Source", "Premium"]
  },
  {
    id: 3,
    name: "커스텀 밀키트",
    desc: "100여종 이상의 농산물을 활용한 고객사 맞춤형 전처리 식자재",
    img: "https://images.unsplash.com/photo-1594489428504-5c0c480a15fd?q=60&w=600&auto=format&fm=jpg&fit=crop",
    tags: ["Customized", "Efficient"]
  },
  {
    id: 4,
    name: "아스파라거스 환",
    desc: "씨밀레만의 특허받은 기술로 제조한 건강 보조 식품",
    img: "https://images.unsplash.com/photo-1506368249639-73a05d6f6488?q=60&w=600&auto=format&fm=jpg&fit=crop",
    tags: ["Patented", "Health"]
  },
  {
    id: 5,
    name: "신선 전처리 채소",
    desc: "엄격한 세척 과정을 거친 바로 조리 가능한 전처리 식자재",
    img: "https://images.unsplash.com/photo-1597362868123-d5161ef011ad?q=60&w=600&auto=format&fm=jpg&fit=crop",
    tags: ["Clean", "Convenient"]
  },
  {
    id: 6,
    name: "유기농 과일 모음",
    desc: "글로벌 네트워크를 통해 공급받는 고당도 유기농 과일",
    img: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?q=60&w=600&auto=format&fm=jpg&fit=crop",
    tags: ["Organic", "Global"]
  }
];

export const ProductSection: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    target.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?q=60&w=600&auto=format&fm=jpg&fit=crop";
  };

  return (
    <section className="py-24 bg-gray-50 overflow-hidden" id="our-products">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h3 className="text-primary font-bold uppercase tracking-widest mb-4">Our Offerings</h3>
            <h2 className="text-4xl font-bold mb-4">건강하고 맛있는 제품</h2>
            <p className="text-gray-600">
              씨밀레에프에스는 신선함을 유지하기 위해 수확 후 즉시 전처리 및 포장 공정을 진행합니다. 
              다양한 글로벌 네트워크와 최신 설비를 통해 최상의 품질을 약속합니다.
            </p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all text-gray-600 shadow-sm"
              aria-label="Previous Products"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all text-gray-600 shadow-sm"
              aria-label="Next Products"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
        
        <div 
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-8 -mx-4 px-4 md:mx-0 md:px-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <style>{`
            .no-scrollbar::-webkit-scrollbar {
              display: none;
            }
          `}</style>
          {products.map((product) => (
            <div 
              key={product.id} 
              className="min-w-[300px] md:min-w-[350px] lg:min-w-[380px] snap-start bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group border border-gray-100 flex-shrink-0"
            >
              <div className="h-72 overflow-hidden bg-gray-200">
                <img 
                  src={product.img} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                  onError={handleImageError}
                  crossOrigin="anonymous"
                />
              </div>
              <div className="p-8">
                <div className="flex gap-2 mb-4">
                  {product.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-wider bg-gray-100 px-3 py-1 rounded-full text-gray-500 border border-gray-200">{tag}</span>
                  ))}
                </div>
                <h4 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{product.name}</h4>
                <p className="text-gray-600 leading-relaxed mb-6 min-h-[48px] line-clamp-2">{product.desc}</p>
                <div className="flex items-center text-primary font-bold group/btn cursor-pointer">
                  <span className="text-sm">Learn More</span>
                  <div className="ml-2 w-8 h-[2px] bg-primary group-hover/btn:w-12 transition-all"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <p className="text-gray-400 text-sm">← Swipe to explore products →</p>
        </div>
      </div>
    </section>
  );
};
