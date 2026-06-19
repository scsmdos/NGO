import React from 'react';

const FounderMessage = () => {
  return (
    <section className="w-full bg-[#FAF9F6] py-6 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-[1200px] mx-auto relative mt-4">
        
        {/* Main Card */}
        <div className="bg-[#B9E1CA] rounded-[24px] md:rounded-[32px] p-4 md:p-10 flex flex-col md:flex-row items-stretch md:items-center gap-0 md:gap-12 relative shadow-sm">
          
          {/* Top/Right Image Section */}
          <div className="w-full md:w-[40%] relative md:order-2 shrink-0">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="MS Kalawati devi" 
              className="w-full h-[320px] md:h-[400px] rounded-[20px] object-cover object-top"
            />
            
            {/* Right Arrow */}
            <button className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-8 h-8 md:w-10 md:h-10 bg-white shadow-md rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-all z-20">
              <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Mobile Quote Marks (Overlapping bottom-left of image) */}
            <div className="absolute -bottom-5 left-4 md:hidden z-20">
              <svg width="50" height="40" viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-sm">
                <path d="M38.8 0H14.4C6.4 0 0 6.4 0 14.4V38.8C0 46.8 6.4 53.2 14.4 53.2H25.2C22.8 63.6 15.6 70.4 6 72V80C22.4 80 34.8 68.8 38.8 53.2V0ZM96.8 0H72.4C64.4 0 58 6.4 58 14.4V38.8C58 46.8 64.4 53.2 72.4 53.2H83.2C80.8 63.6 73.6 70.4 64 72V80C80.4 80 92.8 68.8 96.8 53.2V0Z" fill="white"/>
              </svg>
            </div>
          </div>

          {/* Text Content */}
          <div className="flex-1 text-[#004A55] pt-10 pb-8 md:p-0 md:order-1 relative z-10 flex flex-col justify-center">
            
            {/* Desktop Quote Marks */}
            <div className="hidden md:block absolute -top-8 -left-4 z-0 opacity-80">
              <svg width="60" height="50" viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-sm">
                <path d="M38.8 0H14.4C6.4 0 0 6.4 0 14.4V38.8C0 46.8 6.4 53.2 14.4 53.2H25.2C22.8 63.6 15.6 70.4 6 72V80C22.4 80 34.8 68.8 38.8 53.2V0ZM96.8 0H72.4C64.4 0 58 6.4 58 14.4V38.8C58 46.8 64.4 53.2 72.4 53.2H83.2C80.8 63.6 73.6 70.4 64 72V80C80.4 80 92.8 68.8 96.8 53.2V0Z" fill="white"/>
              </svg>
            </div>

            <p className="text-[15px] md:text-lg font-serif font-medium leading-[1.6] mb-6 relative z-10 px-2 md:px-0">
              At Maa Kalawati Seva Sansthan, we have touched the lives of countless individuals. Together, let's build an India that stands tall in the strength of its unity, richness of its culture, kindness of its people, and the depth of its humanity.
            </p>
            
            <div className="px-2 md:px-0">
              <h3 className="text-base md:text-xl font-bold mb-1">MS Kalawati devi</h3>
              <p className="text-[13px] md:text-sm opacity-85 mb-6 leading-tight">
                Founder Chairperson, Maa Kalawati Seva Sansthan
              </p>
              
              <button className="bg-[#FFE099] text-[#004A55] font-bold text-[10px] md:text-xs tracking-wider px-5 py-2.5 rounded-full hover:bg-[#FCD277] transition-colors shadow-sm inline-block">
                READ MORE
              </button>
            </div>
          </div>
          
          {/* Dots Indicator (Bottom of the card) */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex justify-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#004A55]/60"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-[#004A55]/20"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-[#004A55]/20"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-[#004A55]/20"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-[#004A55]/20"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FounderMessage;
