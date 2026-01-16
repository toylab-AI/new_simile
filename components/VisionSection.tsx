
import React from 'react';

const visions = [
  {
    num: "01",
    title: "고객의 의견을 반영",
    desc: "고객의 의견을 귀 기울여 듣고 신속히 운영에 반영하여 더 나은 가치를 제공하기 위해 노력하겠습니다.",
    icon: (
      <svg className="w-8 h-8 text-primary opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    )
  },
  {
    num: "02",
    title: "최고의 품질 유지",
    desc: "엄선된 재료와 철저한 위생 관리를 바탕으로 항상 신뢰할 수 있는 품질을 유지하겠습니다.",
    icon: (
      <svg className="w-8 h-8 text-primary opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    )
  },
  {
    num: "03",
    title: "안정적인 물품 공급",
    desc: "30년이라는 실 경험을 바탕으로 농가 업체와 복수 거래를 통하여 가격 안정과 공급 안정을 약속합니다.",
    icon: (
      <svg className="w-8 h-8 text-primary opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  }
];

export const VisionSection: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-16">씨밀레에프에스의 3대 약속</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {visions.map((vision, idx) => (
            <div key={idx} className="group p-10 rounded-3xl border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div className="text-primary text-6xl font-black opacity-10 mb-[-1.5rem] group-hover:opacity-20 transition-opacity">
                {vision.num}
              </div>
              <div className="mb-6 flex justify-center">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center">
                  <div className="group-hover:scale-110 transition-transform">
                    {vision.icon}
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-4">{vision.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {vision.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
