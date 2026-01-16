
import React from 'react';

interface HeaderProps {
  scrolled: boolean;
}

export const Header: React.FC<HeaderProps> = ({ scrolled }) => {
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          {/* Custom Logo matching the screenshot */}
          <div className="w-10 h-10 rounded-full flex flex-col overflow-hidden shadow-sm">
             <div className="bg-[#FFD700] w-full h-1/2"></div>
             <div className="bg-primary w-full h-1/2"></div>
          </div>
          <span className={`text-xl font-bold tracking-tight ${scrolled ? 'text-primary' : 'text-primary md:text-white'}`}>
            SIMILE FOOD SYSTEM
          </span>
        </div>
        
        <nav className="hidden md:flex space-x-8">
          {['About Us', 'Sustainability', 'Our Products', 'Facilities', 'History'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className={`text-sm font-semibold uppercase tracking-wider hover:opacity-70 transition-opacity ${scrolled ? 'text-gray-800' : 'text-white'}`}
            >
              {item}
            </a>
          ))}
        </nav>

        <button className={`hidden md:block px-6 py-2 rounded-full font-bold text-sm uppercase transition-colors ${scrolled ? 'bg-primary text-white hover:bg-green-800' : 'bg-primary text-white hover:bg-green-800'}`}>
          Contact Us
        </button>
      </div>
    </header>
  );
};
