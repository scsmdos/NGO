import React from 'react';

const initiatives = [
  {
    id: 1,
    title: "Rural Transformation",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Health",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Education",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    title: "Sports for Development",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    title: "Women Empowerment",
    image: "https://images.unsplash.com/photo-1593113630400-ea4288922497?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    title: "Environment & Animal Welfare",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

const WhatWeDo = () => {
  return (
    <section className="w-full bg-[#FAF9F6] py-10 md:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Header Area */}
        <div className="mb-6 md:mb-12">
          <h2 className="text-[#004A55] text-3xl md:text-[44px] font-serif font-bold mb-3 md:mb-4">
            What We Do
          </h2>
          <p className="text-[#4A646C] text-[13px] md:text-[17px] leading-[1.6] md:leading-relaxed max-w-4xl font-medium">
            Discover how Maa Kalawati Seva Sansthan drives impactful initiatives through diverse focus areas, empowering communities across India.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8">
          {initiatives.map((item) => (
            <div 
              key={item.id} 
              className="bg-white rounded-xl md:rounded-3xl overflow-hidden flex flex-col group cursor-pointer shadow-[0_4px_20px_-10px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_-10px_rgba(0,0,0,0.15)] transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Image Container */}
              <div className="h-[110px] sm:h-[160px] md:h-[260px] w-full overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              {/* Title Content */}
              <div className="p-3 md:p-8 flex-1">
                <h3 className="text-[#004A55] text-[12px] sm:text-[14px] md:text-[20px] font-bold md:font-semibold tracking-wide md:tracking-wide group-hover:text-[#00B074] transition-colors leading-tight">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhatWeDo;
