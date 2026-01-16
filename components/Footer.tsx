
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1a1a1a] text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-bold mb-6 text-[#FFD700]">SIMILE FOOD SYSTEM</h2>
            <p className="text-gray-400 max-w-md mb-8">
              농업회사법인 주식회사 씨밀레에프에스는 신선하고 건강한 식재료를 바탕으로 글로벌 서플라이 체인을 혁신하는 푸드 시스템 리더입니다.
            </p>
            <div className="flex space-x-4">
              {['Facebook', 'LinkedIn', 'Instagram'].map(social => (
                <div key={social} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FFD700] hover:text-gray-900 cursor-pointer transition-all">
                  <span className="text-[10px] font-bold">{social[0]}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4 text-gray-400">
              <li>
                <span className="block text-gray-200 text-sm font-bold uppercase mb-1">Email</span>
                smlfs@naver.com
              </li>
              <li>
                <span className="block text-gray-200 text-sm font-bold uppercase mb-1">Phone</span>
                070-4113-2247
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-6">Location</h3>
            <p className="text-gray-400">
              경기도 하남시 신우실로110번길 13 (감이동)
            </p>
            <button className="mt-4 text-[#FFD700] hover:underline text-sm font-bold">
              Google Maps &rarr;
            </button>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2024 Simile Food System. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
