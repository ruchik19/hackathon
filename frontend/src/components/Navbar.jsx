import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Menu, X, ArrowRight, Home, Users, Award, CalendarCheck,User,Search, ArrowDownNarrowWide , Phone} from 'lucide-react';
import logo from "../assets/logo2.png"


const navItems = [
  { name: 'About', href: 'about', icon: User },
  { name: 'Problem Statements', href: 'ps', icon: Users },
  { name: 'Prizes', href: 'prizes', icon: Award },
  { name: 'Contact', href: 'contact', icon: Phone },
  
];

/**
 * 
 * @param {string} id 
 */
const scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (element) {
    
    element.scrollIntoView({ behavior: 'smooth' });
  }
};



const StickyNav = () => {
  
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home'); 

  
  const handleLinkClick = useCallback((e, href) => {
    e.preventDefault();
    scrollToSection(href);
    setActiveSection(href); 
    setIsOpen(false);
  }, []);

  
  useEffect(() => {
    
    const sectionsToObserve = [
      ...navItems,
      { href: 'register' }, 
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
       
        rootMargin: '-50% 0px -50% 0px',
        threshold: 0, 
      }
    );

    
    sectionsToObserve.forEach((item) => {
      const element = document.getElementById(item.href);
      if (element) {
        observer.observe(element);
      }
    });

    
    return () => {
      sectionsToObserve.forEach((item) => {
        const element = document.getElementById(item.href);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, []); 

  return (
    <nav 
      className={`
        sticky top-0 z-40 w-full backdrop-blur-md 
        bg-blue-400/10 shadow-lg transition-all duration-300
        ${isOpen ? 'h-auto' : 'h-20'} 
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
       
        <div className="flex-shrink-0">
          <a 
            href="#home" 
            onClick={(e) => handleLinkClick(e, 'home')} 
            className="text-2xl font-bold tracking-tight text-white transition-colors"
          >
            <div className='flex justify-center items-center'>
                <img src={logo} alt="" className='h-1/6 w-1/5 mt-3' />
                <span className="text-orange-500 ml-1.5">Cyber</span><span className="text-sky-400">Labs</span>
            </div>
            
          </a>
        </div>

        
        <div className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={`#${item.href}`}
              onClick={(e) => handleLinkClick(e, item.href)}
              className={`
                text-xl py-1 border-b-2 font-medium transition-colors duration-200
                ${activeSection === item.href
                  ? 'text-cyan-400 border-cyan-500' 
                  : 'text-gray-300 border-transparent hover:text-white hover:border-gray-500' 
                }
              `}
            >
              {item.name}
            </a>
          ))}
          
          
          <button
            onClick={(e) => handleLinkClick(e, 'register')}
            className="px-4 py-2 text-xl font-semibold text-white bg-blue-500 rounded-full hover:bg-blue-400 transition-colors duration-300 flex items-center"
          >
            Register <ArrowRight className="ml-2 h-4 w-4" />
          </button>
        </div>

        
        <div className="flex md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            aria-expanded={isOpen}
          >
            <span className="sr-only">Open main menu</span>
            {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
          </button>
        </div>
      </div>

      <div className={`md:hidden ${isOpen ? 'block' : 'hidden'} bg-gray-900/90 pb-3`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={`#${item.href}`}
              onClick={(e) => handleLinkClick(e, item.href)}
              className={`
                block px-3 py-2 rounded-md text-base font-medium transition-colors
                ${activeSection === item.href
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white' 
                }
              `}
            >
              {item.name}
            </a>
          ))}
          
          <button
            onClick={(e) => handleLinkClick(e, 'register')}
            className="w-full text-left px-3 py-2 mt-2 rounded-md text-base font-semibold text-white bg-blue-600 hover:bg-blue-400 transition-colors duration-300 flex items-center justify-between"
          >
            Register <ArrowRight className="ml-2 h-4 w-4" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default StickyNav;