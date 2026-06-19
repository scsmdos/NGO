import { Link } from 'react-router-dom';
import { Sunrise, HeartPulse, GraduationCap, Trophy, UserRound, Tornado, Palette, Leaf, Building2 } from 'lucide-react';

const focusAreas = [
  {
    title: 'Rural\nTransformation',
    icon: Sunrise,
    colorClass: 'border-[#e4333b]',
    bgClass: 'bg-[#e4333b]',
    path: '/what-we-do/rural-transformation'
  },
  {
    title: 'Health',
    icon: HeartPulse,
    colorClass: 'border-[#429a46]',
    bgClass: 'bg-[#429a46]',
    path: '/what-we-do/health'
  },
  {
    title: 'Education',
    icon: GraduationCap,
    colorClass: 'border-[#cd2026]',
    bgClass: 'bg-[#cd2026]',
    path: '/what-we-do/education'
  },
  {
    title: 'Sports for\nDevelopment',
    icon: Trophy,
    colorClass: 'border-[#1b81c4]',
    bgClass: 'bg-[#1b81c4]',
    path: '/what-we-do/sports'
  },
  {
    title: 'Women\nEmpowerment',
    icon: UserRound,
    colorClass: 'border-[#ed3224]',
    bgClass: 'bg-[#ed3224]',
    path: '/what-we-do/women-empowerment'
  },
  {
    title: 'Disaster\nManagement',
    icon: Tornado,
    colorClass: 'border-[#005a96]',
    bgClass: 'bg-[#005a96]',
    path: '/what-we-do/disaster-management'
  },
  {
    title: 'Arts, Culture\n& Heritage',
    icon: Palette,
    colorClass: 'border-[#dca12b]',
    bgClass: 'bg-[#dca12b]',
    path: '/what-we-do/art-culture'
  },
  {
    title: 'Environment\n& Animal Welfare',
    icon: Leaf,
    colorClass: 'border-[#397c3b]',
    bgClass: 'bg-[#397c3b]',
    path: '/what-we-do/environment'
  },
  {
    title: 'Urban\nRenewal',
    icon: Building2,
    colorClass: 'border-[#f29124]',
    bgClass: 'bg-[#f29124]',
    path: '/what-we-do/urban-renewal'
  },
];

import { useState, useRef } from 'react';

const FocusAreas = () => {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollLeft = scrollRef.current.scrollLeft;
      const itemWidth = scrollRef.current.children[0].offsetWidth + 16; // 16 is the gap
      const newIndex = Math.round(scrollLeft / itemWidth);
      if (newIndex !== activeIndex) {
        setActiveIndex(newIndex);
      }
    }
  };

  return (
    <section className="w-full bg-[#FAF9F6] py-5 md:py-7 border-b border-[#EAE6DA] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Scrollable Container */}
        <div 
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex lg:flex-nowrap justify-start lg:justify-between items-start gap-x-4 lg:gap-x-2 xl:gap-x-4 w-full overflow-x-auto snap-x snap-mandatory pb-4 lg:pb-0 scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {focusAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <Link 
                to={area.path} 
                key={index} 
                className="flex-shrink-0 snap-start flex flex-col items-center text-center group cursor-pointer w-[110px] sm:w-[130px] md:w-[140px] lg:flex-1 lg:max-w-[140px]"
              >
                {/* Double Ring Icon Container */}
                <div className={`rounded-full border-[3px] ${area.colorClass} p-[5px] transition-transform duration-300 group-hover:scale-105 shadow-sm group-hover:shadow-md`}>
                  <div className={`rounded-full ${area.bgClass} w-[60px] h-[60px] sm:w-[70px] sm:h-[70px] flex items-center justify-center`}>
                    <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" strokeWidth={1.5} />
                  </div>
                </div>
                
                {/* Title */}
                <h3 className="mt-2.5 text-[#00535e] font-semibold text-[13px] sm:text-[14px] leading-[1.3] whitespace-pre-line group-hover:text-[#003840] transition-colors">
                  {area.title}
                </h3>
              </Link>
            );
          })}
        </div>

        {/* Mobile Pagination Dots */}
        <div className="flex lg:hidden justify-center items-center gap-1.5 mt-2">
          {focusAreas.map((_, index) => (
            <div 
              key={index}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === activeIndex ? 'w-4 bg-[#004A55]' : 'w-1.5 bg-[#004A55]/30'
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default FocusAreas;
