import React from 'react';

const Volunteering = () => {
  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      <div className="relative h-[60vh] md:h-[70vh] bg-black">
        <img 
          src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="Volunteering" 
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div className="max-w-[800px]">
            <span className="text-[#00B074] font-bold tracking-widest uppercase text-sm mb-4 block">Initiative</span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
              Volunteering
            </h1>
            <p className="text-gray-200 text-lg md:text-xl font-medium">
              Join hands with us to bring about a meaningful change in society.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 p-8 md:p-16 -mt-32 relative z-10">
          <h2 className="text-3xl font-serif font-bold text-[#004A55] mb-6">Be the Change</h2>
          <div className="w-16 h-1 bg-[#00B074] rounded-full mb-8"></div>
          
          <div className="space-y-6 text-[#4A646C] text-lg leading-relaxed mb-12">
            <p>
              Volunteers are the backbone of Maa Kalawati Seva Sansthan. Whether it’s teaching in our evening classes, managing relief camps during a flood, or organizing a blood donation drive, we rely on the passion and dedication of citizens like you.
            </p>
            <p>
              We offer flexible volunteering opportunities for students, working professionals, and corporate teams. By giving a few hours of your week, you can profoundly impact someone's life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-[#FAF9F6] p-8 rounded-3xl border border-gray-100">
              <h3 className="text-xl font-bold text-[#004A55] mb-4">How You Can Help</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-[#00B074] mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  <span className="text-[#4A646C]">Teach a Child (Weekends)</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-[#00B074] mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  <span className="text-[#4A646C]">Join Cleanliness Drives</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-[#00B074] mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  <span className="text-[#4A646C]">Pro-bono Professional Services</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-[#FAF9F6] p-8 rounded-3xl border border-gray-100">
              <h3 className="text-xl font-bold text-[#004A55] mb-4">Our Network</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-3xl font-bold text-[#00B074]">10,000+</div>
                  <div className="text-[#4A646C] text-sm font-medium">Active Volunteers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#00B074]">150+</div>
                  <div className="text-[#4A646C] text-sm font-medium">Corporate Partners</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center pt-8 border-t border-gray-200">
            <button className="px-10 py-4 bg-[#004A55] text-white font-bold tracking-widest uppercase rounded-full hover:bg-[#003840] hover:shadow-lg transition-all">
              Register as a Volunteer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Volunteering;
