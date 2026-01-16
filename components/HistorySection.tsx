
import React from 'react';

const milestones = [
  { 
    year: "2008", 
    text: "법인 설립 및 학교급식 사업 개시", 
    desc: "건강한 식자재 유통의 첫 걸음, 아이들의 건강을 위한 학교급식 사업으로 시작했습니다.",
    icon: (
      <svg className="w-16 h-16 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    bgColor: "bg-green-50"
  },
  { 
    year: "2013", 
    text: "하남시 물류창고 신설 및 삼성웰스토리 공급 계약", 
    desc: "물류 기반을 다지고 국내 유수의 급식 파트너십을 맺으며 전문 유통사로 도약했습니다.",
    icon: (
      <svg className="w-16 h-16 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    bgColor: "bg-yellow-50"
  },
  { 
    year: "2016", 
    text: "HACCP 인증 획득 및 경기지사 설립", 
    desc: "철저한 위생 관리를 공식 인정받고 전국적인 유통망 확장을 위해 지사를 설립했습니다.",
    icon: (
      <svg className="w-16 h-16 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    bgColor: "bg-green-50"
  },
  { 
    year: "2018", 
    text: "GS리테일, 이마트 등 주요 유통사 공급 확대", 
    desc: "B2B를 넘어 대형 마트와 편의점 채널로 신선 식품 공급을 대폭 확대했습니다.",
    icon: (
      <svg className="w-16 h-16 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    bgColor: "bg-yellow-50"
  },
  { 
    year: "2021", 
    text: "아스파라거스 글로벌 소싱 및 '아린팜' 브랜드 런칭", 
    desc: "베트남, 태국 산지 직영 관리를 통해 차별화된 프리미엄 채소 브랜드를 선보였습니다.",
    icon: (
      <svg className="w-16 h-16 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
    bgColor: "bg-green-50"
  },
  { 
    year: "2024", 
    text: "사무실 및 시설 확장 이전 (하남시 감이동)", 
    desc: "최첨단 시설과 쾌적한 환경을 갖춘 새 보금자리에서 제2의 도약을 준비합니다.",
    icon: (
      <svg className="w-16 h-16 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    bgColor: "bg-yellow-50"
  },
  { 
    year: "2025", 
    text: "서울시 '올본' 일반농산물 납품업체 선정", 
    desc: "공공 급식 분야에서 그 품질과 안전성을 다시 한번 인정받았습니다.",
    icon: (
      <svg className="w-16 h-16 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    bgColor: "bg-green-50"
  }
];

export const HistorySection: React.FC = () => {
  return (
    <section className="py-32 bg-white overflow-hidden" id="history">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <h3 className="text-primary font-bold uppercase tracking-widest mb-4">Our Journey</h3>
          <h2 className="text-4xl md:text-5xl font-bold">씨밀레의 발자취</h2>
          <div className="mt-6 w-24 h-1 bg-primary mx-auto"></div>
        </div>
        
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Center Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 -translate-x-1/2 hidden md:block"></div>
          
          <div className="space-y-32">
            {milestones.map((m, idx) => (
              <div 
                key={idx} 
                className={`relative flex flex-col md:flex-row items-center gap-8 ${
                  idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Year Display (Very Large) */}
                <div className={`w-full md:w-1/2 flex flex-col items-center relative ${
                  idx % 2 === 0 ? 'md:items-end md:pr-12' : 'md:items-start md:pl-12'
                }`}>
                   <span className="text-7xl md:text-9xl font-black text-gray-50 absolute -z-10 select-none opacity-50 md:opacity-100">
                     {m.year}
                   </span>
                   <span className="text-5xl md:text-6xl font-bold text-primary mb-2 relative">
                     {m.year}
                   </span>
                </div>

                {/* Timeline Dot (Desktop only) */}
                <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center justify-center z-10">
                  <div className="w-4 h-4 rounded-full bg-primary ring-8 ring-green-50 shadow-sm"></div>
                </div>

                {/* Content Section: Icon + Text */}
                <div className={`w-full md:w-1/2 flex flex-col items-center ${
                  idx % 2 === 0 ? 'md:items-start md:pl-12 text-center md:text-left' : 'md:items-end md:pr-12 text-center md:text-right'
                }`}>
                  <div className={`w-24 h-24 rounded-3xl ${m.bgColor} flex items-center justify-center mb-6 shadow-sm group hover:scale-110 transition-transform duration-300`}>
                    {m.icon}
                  </div>
                  <h4 className="text-2xl font-bold mb-3 text-gray-900">{m.text}</h4>
                  <p className="text-gray-600 leading-relaxed text-lg max-w-md">
                    {m.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
