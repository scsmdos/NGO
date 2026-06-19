import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: 'WE CARE',
    subtitle: 'Guided by the overarching philosophy \u2013 \u2018We Care\u2019 \u2013 we aim to catalyse positive change in the society.',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    linkText: 'KNOW MORE'
  },
  {
    id: 2,
    title: 'EMPOWERING LIVES',
    subtitle: 'Transforming communities through sustainable development and dedicated support for the marginalized.',
    image: 'https://images.unsplash.com/photo-1524069290683-0457abfe42c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    linkText: 'KNOW MORE'
  },
  {
    id: 3,
    title: 'HEALTH FOR ALL',
    subtitle: 'Ensuring accessible and quality healthcare services reach the most remote corners of our country.',
    image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    linkText: 'KNOW MORE'
  },
  {
    id: 4,
    title: 'BUILDING FUTURES',
    subtitle: 'Fostering sports, education, and cultural heritage to build a strong, united, and vibrant society.',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    linkText: 'KNOW MORE'
  }
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide(currentSlide === slides.length - 1 ? 0 : currentSlide + 1);
  };

  const prevSlide = () => {
    setCurrentSlide(currentSlide === 0 ? slides.length - 1 : currentSlide - 1);
  };

  return (
    <section className="w-full bg-[#FAF9F6] pb-10 pt-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1400px] mx-auto relative rounded-[32px] overflow-hidden h-[450px] md:h-[550px] lg:h-[650px] shadow-lg group">
        
        {/* Slides Container */}
        <div 
          className="flex transition-transform duration-700 ease-in-out h-full"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide) => (
            <div key={slide.id} className="min-w-full h-full relative">
              {/* Background Image */}
              <img 
                src={slide.image} 
                alt={slide.title} 
                className="absolute inset-0 w-full h-full object-cover"
              />
              
              {/* Gradient Overlay for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-16 lg:px-24 w-full md:w-[80%] lg:w-[60%]">
                <h1 className="text-white text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-4 tracking-wide">
                  {slide.title}
                </h1>
                <p className="text-gray-100 text-lg md:text-xl font-medium mb-8 leading-relaxed max-w-2xl">
                  {slide.subtitle}
                </p>
                <div>
                  <a href="#" className="inline-block text-white text-[13px] md:text-sm font-bold uppercase tracking-widest border-b-2 border-white pb-1 hover:text-gray-300 hover:border-gray-300 transition-colors">
                    {slide.linkText}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows (Hidden on mobile, appear on hover on desktop) */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/40 backdrop-blur-sm text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/40 backdrop-blur-sm text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block"
        >
          <ChevronRight className="w-8 h-8" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                currentSlide === index ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
