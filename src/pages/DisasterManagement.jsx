import React from 'react';

const DisasterManagement = () => {
  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      <div className="relative h-[60vh] md:h-[70vh] bg-black">
        <img 
          src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="Disaster Management" 
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div className="max-w-[800px]">
            <span className="text-[#00B074] font-bold tracking-widest uppercase text-sm mb-4 block">Initiative</span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
              Disaster Management
            </h1>
            <p className="text-gray-200 text-lg md:text-xl font-medium">
              Rapid response and long-term rehabilitation for communities affected by natural calamities.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 p-8 md:p-16 -mt-32 relative z-10">
          <h2 className="text-3xl font-serif font-bold text-[#004A55] mb-6">Our Approach</h2>
          <div className="w-16 h-1 bg-[#00B074] rounded-full mb-8"></div>
          
          <div className="space-y-6 text-[#4A646C] text-lg leading-relaxed mb-12">
            <p>
              In times of crisis, speed is life. Our disaster management team is trained for rapid deployment to provide immediate relief, including food, clean water, and medical aid during floods and earthquakes.
            </p>
            <p>
              Beyond immediate relief, we focus on long-term rehabilitation—rebuilding homes, restoring livelihoods, and developing disaster-resilient infrastructure to prepare communities for future challenges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#FAF9F6] p-8 rounded-3xl border border-gray-100">
              <h3 className="text-xl font-bold text-[#004A55] mb-4">Key Interventions</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-[#00B074] mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  <span className="text-[#4A646C]">Immediate Relief Camps</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-[#00B074] mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  <span className="text-[#4A646C]">Livelihood Restoration</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-[#00B074] mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  <span className="text-[#4A646C]">Community Early Warning Systems</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-[#FAF9F6] p-8 rounded-3xl border border-gray-100">
              <h3 className="text-xl font-bold text-[#004A55] mb-4">Impact</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-3xl font-bold text-[#00B074]">1M+</div>
                  <div className="text-[#4A646C] text-sm font-medium">Relief Packets Distributed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#00B074]">1,200+</div>
                  <div className="text-[#4A646C] text-sm font-medium">Homes Rebuilt</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisasterManagement;
