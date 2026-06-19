import React from 'react';

const Awards = () => {
  return (
    <div className="pt-16 pb-20 bg-[#FAF9F6] min-h-[70vh]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#004A55] mb-12 text-center">
          Awards & Recognition
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 flex items-center gap-6">
            <div className="w-24 h-24 bg-[#FFD700]/20 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-12 h-12 text-[#B8860B]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path></svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#004A55] mb-2">NGO of the Year 2024</h3>
              <p className="text-[#4A646C]">Awarded by the Bihar State Social Welfare Board for outstanding contributions to rural development.</p>
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 flex items-center gap-6">
            <div className="w-24 h-24 bg-[#FFD700]/20 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-12 h-12 text-[#B8860B]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path></svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#004A55] mb-2">Excellence in Healthcare</h3>
              <p className="text-[#4A646C]">Recognized by the National Health Mission for our mega health camps in remote areas.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Awards;
