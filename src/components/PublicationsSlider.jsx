import React, { useState } from 'react';

const publications = [
  {
    id: 1,
    title: "Annual Impact Report 2025: Grassroots Transformation",
    description: "This comprehensive publication brings together key insights, achievements, and statistics demonstrating how our grassroots initiatives have transformed rural communities across Bihar. It highlights success stories in education, health, and sustainable livelihoods.",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    title: "Empowering Rural Women: A Strategic Case Study",
    description: "A detailed report highlighting the stories of resilience and success from our women empowerment programs. Written by leading social workers, it explores how localized skill-building centers are creating sustainable income sources for women in villages.",
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  }
];

const PublicationsSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? publications.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === publications.length - 1 ? 0 : prev + 1));
  };

  const currentSlide = publications[currentIndex];

  return (
    <section className="w-full bg-[#FAF9F6] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1200px] mx-auto relative">
        
        {/* Main Slider Container */}
        <div className="bg-[#CEEAD6] rounded-[40px] px-4 md:px-20 py-10 md:py-20 flex flex-col md:flex-row items-center relative shadow-sm overflow-hidden border border-[#BDE0C7]">
          
          {/* Slide Content Wrapper */}
          <div className="flex flex-col md:flex-row w-full items-center gap-8 md:gap-16 relative z-10 transition-opacity duration-500 ease-in-out">
            
            {/* Image Side with Arrows */}
            <div className="w-full md:w-[45%] flex justify-center items-center relative">
              
              {/* Left Navigation Arrow */}
              <button 
                onClick={handlePrev}
                className="absolute left-0 md:-left-12 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full border-[1.5px] border-[#004A55]/30 flex items-center justify-center text-[#004A55] hover:bg-[#004A55]/10 hover:border-[#004A55]/50 transition-all z-30"
                aria-label="Previous Publication"
              >
                <svg className="w-4 h-4 md:w-5 md:h-5 pr-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Right Navigation Arrow */}
              <button 
                onClick={handleNext}
                className="absolute right-0 md:-right-12 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full border-[1.5px] border-[#004A55]/30 flex items-center justify-center text-[#004A55] hover:bg-[#004A55]/10 hover:border-[#004A55]/50 transition-all z-30"
                aria-label="Next Publication"
              >
                <svg className="w-4 h-4 md:w-5 md:h-5 pl-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* Decorative Book Shadow Layer */}
              <div className="absolute inset-0 max-w-[200px] md:max-w-[280px] mx-auto bg-white shadow-xl rounded-r-md rounded-l-sm transform rotate-3 scale-[0.95] translate-x-3 opacity-90"></div>
              
              <img 
                src={currentSlide.image} 
                alt={currentSlide.title} 
                className="w-full max-w-[200px] md:max-w-[280px] h-[280px] md:h-[400px] object-cover drop-shadow-2xl rounded-r-md rounded-l-sm border-l-4 border-[#004A55]/10 transform -rotate-3 relative z-10"
              />
            </div>

            {/* Text Side */}
            <div className="w-full md:w-[55%] text-[#004A55] flex flex-col items-center md:items-start text-center md:text-left px-2 md:px-0">
              <h2 className="text-[22px] md:text-[42px] font-serif font-bold leading-[1.3] md:leading-[1.2] mb-4 md:mb-6">
                {currentSlide.title}
              </h2>
              <p className="text-[12px] md:text-[17px] leading-[1.6] md:leading-relaxed mb-6 md:mb-8 font-medium opacity-90 max-w-[500px]">
                {currentSlide.description}
              </p>
              <button className="hidden md:block px-10 py-2.5 rounded-full border border-[#004A55] text-[#004A55] text-sm font-bold tracking-widest hover:bg-[#004A55] hover:text-white transition-colors uppercase w-fit">
                View
              </button>
            </div>

          </div>
        </div>
        
      </div>
    </section>
  );
};

export default PublicationsSlider;
