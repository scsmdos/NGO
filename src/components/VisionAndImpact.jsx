import React from 'react';

const VisionAndImpact = () => {
  return (
    <section className="w-full bg-[#FAF9F6] py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-4">
        
        {/* Top Banner */}
        <div className="relative bg-[#CEEAD6] rounded-[24px] p-8 md:p-10 overflow-hidden flex flex-col md:flex-row items-center justify-center border border-[#BDE0C7] text-center shadow-sm">
          
          {/* Decorative Leaves Top-Left */}
          <div className="absolute -top-12 -left-12 flex">
            <div className="w-24 h-24 md:w-36 md:h-36 bg-[#34A853] rounded-tl-full rounded-br-full opacity-70 transform rotate-12 mix-blend-multiply"></div>
            <div className="w-28 h-28 md:w-40 md:h-40 bg-[#238B45] rounded-tl-full rounded-br-full opacity-70 transform -rotate-12 -ml-12 md:-ml-20 mt-4 md:mt-8 mix-blend-multiply"></div>
          </div>

          {/* Decorative Leaves Bottom-Right */}
          <div className="absolute -bottom-12 -right-8 flex">
            <div className="w-32 h-32 md:w-48 md:h-48 bg-[#34A853] rounded-tl-full rounded-br-full opacity-70 transform -rotate-[30deg] mix-blend-multiply"></div>
            <div className="w-24 h-24 md:w-40 md:h-40 bg-[#238B45] rounded-tl-full rounded-br-full opacity-70 transform rotate-12 -ml-16 md:-ml-24 -mt-6 md:-mt-10 mix-blend-multiply"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 w-full md:w-[85%] lg:w-[75%] text-[#004A55] flex flex-col items-center">
            <h2 className="text-2xl md:text-4xl font-serif font-bold leading-[1.2] mb-4 max-w-[400px] md:max-w-none">
              We Care for the Planet and its People
            </h2>
            <p className="text-[13px] md:text-base leading-[1.6] mb-6 font-medium max-w-[500px]">
              Maa Kalawati Seva Sansthan envisions an inclusive and equitable society where everyone has equal opportunity to realise their full potential. The spirit of 'We Care' drives us to work towards the vision of an equitable, inclusive, and prosperous India by empowering every individual.
            </p>
            <button className="bg-[#FDE4A9] text-[#004A55] font-bold text-[10px] md:text-xs tracking-wider px-6 md:px-8 py-2.5 md:py-3 rounded-full hover:bg-[#FCD277] transition-colors shadow-sm">
              KNOW MORE
            </button>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="grid grid-cols-2 gap-3 md:gap-4 mt-2">
          
          {/* Stat 1 (Yellow) */}
          <div className="bg-[#FDE4A9] rounded-[16px] md:rounded-[20px] py-4 md:py-6 px-2 flex flex-col items-center justify-center text-[#004A55] shadow-sm text-center">
            <div className="flex items-baseline justify-center">
              <span className="text-[32px] md:text-[56px] font-serif font-bold leading-none relative">
                97
                <svg className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 absolute -top-0.5 -right-3 md:-right-4 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </span>
              <span className="text-[16px] md:text-[28px] font-serif font-semibold ml-3.5 md:ml-5">
                million
              </span>
            </div>
            <p className="text-[11px] md:text-[17px] mt-1.5 md:mt-2 font-medium">Lives touched</p>
          </div>

          {/* Stat 2 (Green) */}
          <div className="bg-[#D4EEDB] rounded-[16px] md:rounded-[20px] py-4 md:py-6 px-2 flex flex-col items-center justify-center text-[#004A55] shadow-sm text-center">
            <div className="flex items-baseline justify-center">
              <span className="text-[32px] md:text-[56px] font-serif font-bold leading-none relative">
                98,000
                <svg className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 absolute -top-0.5 -right-3 md:-right-4 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </span>
            </div>
            <p className="text-[11px] md:text-[17px] mt-1.5 md:mt-2 font-medium">Villages covered</p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default VisionAndImpact;
