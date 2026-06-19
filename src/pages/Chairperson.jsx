import React from 'react';

const Chairperson = () => {
  return (
    <div className="pt-16 pb-20 bg-[#FAF9F6]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#004A55] mb-12 text-center">
          Message from the Chairperson
        </h1>

        <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            
            {/* Left Image Section */}
            <div className="w-full lg:w-[40%] bg-[#004A55] relative min-h-[500px]">
              <img 
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Chairperson" 
                className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-90"
              />
              <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/80 to-transparent text-white">
                <h2 className="text-3xl font-serif font-bold mb-1">Maa Kalawati</h2>
                <p className="text-[#00B074] font-semibold tracking-widest uppercase text-sm">Founder & Chairperson</p>
              </div>
            </div>

            {/* Right Content Section */}
            <div className="w-full lg:w-[60%] p-10 md:p-16 flex flex-col justify-center text-[#4A646C] text-lg leading-relaxed">
              
              <svg className="w-12 h-12 text-[#CEEAD6] mb-6" fill="currentColor" viewBox="0 0 32 32">
                <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.896 3.456-8.352 9.12-8.352 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z"></path>
              </svg>

              <p className="mb-6">
                Welcome to Maa Kalawati Seva Sansthan. When we embarked on this journey over a decade ago, our vision was simple: to bring a smile to the faces of those who had been forgotten by society. Today, as I look back at the millions of lives we have touched, my heart is filled with immense gratitude.
              </p>
              <p className="mb-6">
                Development is not just about building infrastructure; it is about building people. It is about unlocking the potential of a child sitting in a remote village school. It is about giving a woman the financial independence to make decisions for her family.
              </p>
              <p className="mb-8">
                Our success belongs to our incredible team, our generous donors, and most importantly, the resilient communities we serve. As we step into the future, we remain steadfast in our commitment to equity, transparency, and sustainable impact. Together, let us continue to build a world where opportunity is not a privilege, but a right for all.
              </p>

              <div className="border-t border-gray-200 pt-8 mt-auto">
                <p className="font-serif text-2xl text-[#004A55] font-bold">Maa Kalawati</p>
                <p className="text-sm font-bold tracking-widest text-gray-400 uppercase mt-1">Founder Chairperson</p>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Chairperson;
