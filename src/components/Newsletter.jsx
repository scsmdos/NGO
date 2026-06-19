import React from 'react';

const Newsletter = () => {
  return (
    <section className="w-full bg-[#FAF9F6] py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1200px] mx-auto relative">
        
        {/* Main Container */}
        <div className="bg-[#CEEAD6] rounded-[24px] md:rounded-[32px] px-4 md:px-6 py-8 md:py-12 flex flex-col items-center justify-center text-center shadow-sm border border-[#BDE0C7]">
          
          <h2 className="text-[#004A55] text-[26px] md:text-[40px] font-serif font-bold mb-2 md:mb-3 leading-[1.2]">
            Sign up for our latest updates
          </h2>
          
          <p className="text-[#004A55] text-[13px] md:text-[17px] leading-[1.5] md:leading-relaxed mb-6 md:mb-8 max-w-[95%] md:max-w-2xl font-medium opacity-90 px-1">
            Get our email updates on the projects accelerating the development to an inclusive sustainable India
          </p>
          
          <form className="w-full max-w-[600px] flex flex-col items-center px-2" onSubmit={(e) => e.preventDefault()}>
            <div className="w-full md:w-[85%] relative mb-6">
              <input 
                type="email" 
                placeholder="Enter your email address *" 
                required
                className="w-full bg-transparent border-b border-[#004A55]/40 focus:border-[#004A55] py-1.5 md:py-2 text-[#004A55] placeholder-[#004A55]/70 outline-none transition-colors text-[13px] md:text-[16px] font-medium px-1"
              />
            </div>
            
            <button 
              type="submit"
              className="bg-[#043d3d] md:bg-[#004A55] text-white text-[11px] md:text-sm font-bold tracking-[0.15em] hover:bg-[#003840] hover:shadow-lg transition-all shadow-md uppercase w-[90%] md:w-auto px-12 py-3 md:py-3.5 rounded-full"
            >
              SUBSCRIBE
            </button>
          </form>
          
        </div>
        
      </div>
    </section>
  );
};

export default Newsletter;
