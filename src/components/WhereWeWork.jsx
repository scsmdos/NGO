import React from 'react';

const WhereWeWork = () => {
  return (
    <section className="w-full bg-[#FAF9F6] py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1200px] mx-auto relative">
        
        {/* Main Container */}
        <div className="rounded-[32px] overflow-hidden bg-gradient-to-b from-white from-30% via-[#E5F8FA] to-[#B8EDF5] px-5 py-8 md:p-10 flex flex-col lg:flex-row relative shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#E5F8FA]">
          
          {/* Left Content */}
          <div className="lg:w-[45%] flex flex-col z-10 lg:pr-10">
            <h2 className="text-[#004A55] text-[28px] md:text-4xl font-serif font-bold mb-4">
              Where We Work
            </h2>
            <p className="text-[#4A646C] text-[13px] md:text-base leading-[1.6] mb-6 md:mb-10 max-w-[420px] font-medium">
              Maa Kalawati Seva Sansthan's efforts have already touched the lives of more than 97 million (9.7 crore) people across India.
            </p>
            
            {/* Desktop Stats (Hidden on mobile) */}
            <div className="hidden lg:flex gap-4 mt-auto">
              <div className="bg-[#FDE4A9] rounded-[16px] flex-1 flex flex-col items-center justify-center py-5 text-[#004A55] shadow-sm">
                <span className="text-4xl font-bold font-serif mb-1">36</span>
                <span className="text-xs font-semibold">States & UT</span>
              </div>
              <div className="bg-[#CEEAD6] rounded-[16px] flex-1 flex flex-col items-center justify-center py-5 text-[#004A55] shadow-sm">
                <span className="text-4xl font-bold font-serif mb-1">98,000</span>
                <span className="text-xs font-semibold">Villages</span>
              </div>
            </div>
          </div>

          {/* Right Content - Map & Mobile Stats */}
          <div className="lg:w-[55%] relative flex flex-col justify-center items-center z-10 w-full">
            
            {/* India Map Wrapper */}
            <div className="relative w-full max-w-[280px] md:max-w-[400px] lg:mr-10">
              {/* Map Image (Styled to look green) */}
              <img 
                src="https://raw.githubusercontent.com/djaiss/mapsicon/master/all/in/vector.svg" 
                alt="Map of India" 
                className="w-full h-auto drop-shadow-md opacity-80"
                style={{ 
                  filter: 'invert(85%) sepia(20%) saturate(600%) hue-rotate(60deg) brightness(95%) contrast(85%)'
                }}
              />
              
              {/* Map Markers */}
              <div className="absolute inset-0">
                <div className="absolute top-[38%] left-[28%] w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full border-[2px] border-[#34A853] bg-white/50 shadow-sm flex items-center justify-center"><div className="w-[3px] h-[3px] bg-[#34A853] rounded-full"></div></div>
                <div className="absolute top-[33%] left-[36%] w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full border-[2px] border-[#34A853] bg-white/50 shadow-sm flex items-center justify-center"><div className="w-[3px] h-[3px] bg-[#34A853] rounded-full"></div></div>
                <div className="absolute top-[42%] left-[45%] w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full border-[2px] border-[#34A853] bg-white/50 shadow-sm flex items-center justify-center"><div className="w-[3px] h-[3px] bg-[#34A853] rounded-full"></div></div>
                <div className="absolute top-[52%] left-[38%] w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full border-[2px] border-[#34A853] bg-white/50 shadow-sm flex items-center justify-center"><div className="w-[3px] h-[3px] bg-[#34A853] rounded-full"></div></div>
                <div className="absolute top-[62%] left-[32%] w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full border-[2px] border-[#34A853] bg-white/50 shadow-sm flex items-center justify-center"><div className="w-[3px] h-[3px] bg-[#34A853] rounded-full"></div></div>
                <div className="absolute top-[40%] left-[53%] w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full border-[2px] border-[#34A853] bg-white/50 shadow-sm flex items-center justify-center"><div className="w-[3px] h-[3px] bg-[#34A853] rounded-full"></div></div>
                <div className="absolute top-[48%] left-[62%] w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full border-[2px] border-[#34A853] bg-white/50 shadow-sm flex items-center justify-center"><div className="w-[3px] h-[3px] bg-[#34A853] rounded-full"></div></div>
                <div className="absolute top-[75%] left-[35%] w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full border-[2px] border-[#34A853] bg-white/50 shadow-sm flex items-center justify-center"><div className="w-[3px] h-[3px] bg-[#34A853] rounded-full"></div></div>
                <div className="absolute top-[20%] left-[30%] w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full border-[2px] border-[#34A853] bg-white/50 shadow-sm flex items-center justify-center"><div className="w-[3px] h-[3px] bg-[#34A853] rounded-full"></div></div>
                <div className="absolute top-[55%] left-[28%] w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full border-[2px] border-[#34A853] bg-white/50 shadow-sm flex items-center justify-center"><div className="w-[3px] h-[3px] bg-[#34A853] rounded-full"></div></div>
              </div>
            </div>

            {/* Mobile Stats (Visible on mobile, placed below the map) */}
            <div className="flex lg:hidden gap-3 mt-8 w-full max-w-[400px]">
              <div className="bg-[#FDE4A9] rounded-[16px] flex-1 flex flex-col items-center justify-center py-4 text-[#004A55] shadow-sm">
                <span className="text-[26px] font-bold font-serif mb-0.5 tracking-tight">36</span>
                <span className="text-[11px] font-semibold">States & UT</span>
              </div>
              <div className="bg-[#CEEAD6] rounded-[16px] flex-1 flex flex-col items-center justify-center py-4 text-[#004A55] shadow-sm">
                <span className="text-[26px] font-bold font-serif mb-0.5 tracking-tight">98,000</span>
                <span className="text-[11px] font-semibold">Villages</span>
              </div>
            </div>
            
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhereWeWork;
