import React from 'react';

const OurStory = () => {
  return (
    <div className="pt-16 pb-20 bg-[#FAF9F6]">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#004A55] mb-6">
            Our Journey
          </h1>
          <p className="text-[#4A646C] text-lg max-w-3xl mx-auto">
            From a small room with big dreams to a widespread movement of change. Discover the milestones that shaped Maa Kalawati Seva Sansthan.
          </p>
        </div>

        <div className="bg-white p-8 md:p-16 rounded-[40px] shadow-sm border border-gray-100">
          
          <img 
            src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
            alt="Our Journey" 
            className="w-full h-[400px] object-cover rounded-3xl mb-12"
          />
          
          {/* Timeline */}
          <div className="relative border-l-4 border-[#CEEAD6] ml-4 md:ml-10 space-y-12 pb-8">
            
            <div className="relative pl-8 md:pl-12">
              <div className="absolute -left-[14px] top-1 w-6 h-6 rounded-full bg-[#00B074] border-4 border-white shadow-sm"></div>
              <h3 className="text-2xl font-bold text-[#004A55] mb-2 font-serif">2010: The Inception</h3>
              <p className="text-[#4A646C] text-lg leading-relaxed">
                Maa Kalawati Seva Sansthan was officially registered. Our founder, moved by the stark healthcare inequalities in rural Bihar, organized the first free medical camp in a remote village, serving over 500 patients in a single day.
              </p>
            </div>

            <div className="relative pl-8 md:pl-12">
              <div className="absolute -left-[14px] top-1 w-6 h-6 rounded-full bg-[#00B074] border-4 border-white shadow-sm"></div>
              <h3 className="text-2xl font-bold text-[#004A55] mb-2 font-serif">2014: Expanding Horizons</h3>
              <p className="text-[#4A646C] text-lg leading-relaxed">
                Realizing that health is closely tied to education and income, the NGO expanded its focus. We launched our first "Pathshala" (evening school) and started women's vocational training centers.
              </p>
            </div>

            <div className="relative pl-8 md:pl-12">
              <div className="absolute -left-[14px] top-1 w-6 h-6 rounded-full bg-[#00B074] border-4 border-white shadow-sm"></div>
              <h3 className="text-2xl font-bold text-[#004A55] mb-2 font-serif">2018: The Digital Leap</h3>
              <p className="text-[#4A646C] text-lg leading-relaxed">
                We adopted 20 government schools and equipped them with smart classes and computer labs. This year also marked our expansion into 10 new districts across the state.
              </p>
            </div>

            <div className="relative pl-8 md:pl-12">
              <div className="absolute -left-[14px] top-1 w-6 h-6 rounded-full bg-[#00B074] border-4 border-white shadow-sm"></div>
              <h3 className="text-2xl font-bold text-[#004A55] mb-2 font-serif">2020: Pandemic Resilience</h3>
              <p className="text-[#4A646C] text-lg leading-relaxed">
                During the global crisis, our volunteers were on the frontlines. We distributed over 1 million food packets, provided medical oxygen to rural clinics, and helped thousands of migrant workers reach their homes safely.
              </p>
            </div>

            <div className="relative pl-8 md:pl-12">
              <div className="absolute -left-[14px] top-1 w-6 h-6 rounded-full bg-[#00B074] border-4 border-white shadow-sm"></div>
              <h3 className="text-2xl font-bold text-[#004A55] mb-2 font-serif">Today & Beyond</h3>
              <p className="text-[#4A646C] text-lg leading-relaxed">
                With a strong network of partners and volunteers, we are now focusing on sustainable rural transformation and climate resilience, ensuring that the communities we serve thrive for generations to come.
              </p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default OurStory;
