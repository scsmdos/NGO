import React from 'react';

const ArtCulture = () => {
  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      <div className="relative h-[60vh] md:h-[70vh] bg-black">
        <img 
          src="https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="Art, Culture & Heritage" 
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div className="max-w-[800px]">
            <span className="text-[#00B074] font-bold tracking-widest uppercase text-sm mb-4 block">Initiative</span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
              Art, Culture & Heritage
            </h1>
            <p className="text-gray-200 text-lg md:text-xl font-medium">
              Preserving traditional art forms and supporting local artisans.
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
              Bihar has a rich cultural tapestry that is slowly fading. We are committed to preserving traditional art forms like Madhubani painting, Sujani embroidery, and local folk music by integrating them into modern markets.
            </p>
            <p>
              By organizing artisan melas (fairs) and providing e-commerce training, we ensure that traditional artists receive fair compensation and that their centuries-old skills are passed down to the next generation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#FAF9F6] p-8 rounded-3xl border border-gray-100">
              <h3 className="text-xl font-bold text-[#004A55] mb-4">Key Interventions</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-[#00B074] mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  <span className="text-[#4A646C]">Artisan Capacity Building Workshops</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-[#00B074] mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  <span className="text-[#4A646C]">Market Linkage & E-commerce Training</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-[#00B074] mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  <span className="text-[#4A646C]">Heritage Site Cleanliness Drives</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-[#FAF9F6] p-8 rounded-3xl border border-gray-100">
              <h3 className="text-xl font-bold text-[#004A55] mb-4">Impact</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-3xl font-bold text-[#00B074]">5,000+</div>
                  <div className="text-[#4A646C] text-sm font-medium">Artisans Supported</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#00B074]">10+</div>
                  <div className="text-[#4A646C] text-sm font-medium">Annual Craft Fairs Organized</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtCulture;
