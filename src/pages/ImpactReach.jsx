import React from 'react';

const ImpactReach = () => {
  return (
    <div className="pt-16 pb-20 bg-[#FAF9F6] min-h-[60vh]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#004A55] mb-6">
            Our Impact & Reach
          </h1>
          <p className="text-[#4A646C] text-lg max-w-3xl mx-auto">
            Since our inception in 2010, we have relentlessly worked towards expanding our footprint to reach the most vulnerable populations. Our numbers tell a story of hope, resilience, and transformation.
          </p>
        </div>
        
        {/* Big Numbers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20 text-center">
          <div className="bg-white p-10 rounded-[32px] shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <h2 className="text-5xl font-bold text-[#00B074] mb-3">50+</h2>
            <p className="text-[#004A55] font-semibold text-lg">Districts Reached</p>
          </div>
          <div className="bg-white p-10 rounded-[32px] shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <h2 className="text-5xl font-bold text-[#00B074] mb-3">2M+</h2>
            <p className="text-[#004A55] font-semibold text-lg">Lives Touched</p>
          </div>
          <div className="bg-white p-10 rounded-[32px] shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <h2 className="text-5xl font-bold text-[#00B074] mb-3">500+</h2>
            <p className="text-[#004A55] font-semibold text-lg">Villages Transformed</p>
          </div>
          <div className="bg-white p-10 rounded-[32px] shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <h2 className="text-5xl font-bold text-[#00B074] mb-3">10k+</h2>
            <p className="text-[#004A55] font-semibold text-lg">Volunteers</p>
          </div>
        </div>

        {/* Detailed Impact Section */}
        <div className="bg-white rounded-[40px] p-8 md:p-16 shadow-sm border border-gray-100">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="w-full lg:w-1/2">
              <h3 className="text-3xl font-bold text-[#004A55] font-serif mb-6">A Decade of Measurable Change</h3>
              <p className="text-[#4A646C] text-[17px] leading-relaxed mb-6">
                Our approach to social development is deeply rooted in data and continuous evaluation. We believe that good intentions must be backed by measurable outcomes. 
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-[#00B074] mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  <span className="text-[#4A646C] text-[17px]"><strong>85% improvement</strong> in school attendance in our adopted villages.</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-[#00B074] mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  <span className="text-[#4A646C] text-[17px]"><strong>60% reduction</strong> in maternal mortality rates in our primary intervention zones.</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-[#00B074] mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  <span className="text-[#4A646C] text-[17px]"><strong>Over 5,000 women</strong> successfully running their own micro-enterprises.</span>
                </li>
              </ul>
            </div>
            <div className="w-full lg:w-1/2">
              <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Impact" className="w-full h-auto rounded-[32px] shadow-md" />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ImpactReach;
