import React from 'react';

const SuccessStories = () => {
  const stories = [
    {
      id: 1,
      title: 'How Solar Irrigation Changed Lives in Rural Bihar',
      date: 'June 15, 2026',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      excerpt: 'Discover how the introduction of solar-powered water pumps has doubled the agricultural yield for over 500 farmers.'
    },
    {
      id: 2,
      title: 'Empowering Women: The Journey of Shakti SHG',
      date: 'March 05, 2026',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      excerpt: 'Follow the inspiring journey of 20 women who built a successful handicraft business from scratch.'
    },
    {
      id: 3,
      title: 'From Dropouts to Graduates: Education Triumphs',
      date: 'January 20, 2026',
      readTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      excerpt: 'Read how our remedial evening classes helped 50 former dropouts pass their board exams with flying colors.'
    }
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen pt-12 pb-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section (Smaller Font, Mobile Responsive) */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[#00B074] font-bold tracking-widest uppercase text-sm mb-3 block">Insights</span>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#004A55] mb-4">Success Stories</h1>
          <p className="text-[#4A646C] text-base md:text-lg">
            Real stories of transformation, resilience, and hope from the communities we serve.
          </p>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {stories.map((story) => (
            <div key={story.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group hover:shadow-xl transition-all duration-300 flex flex-col">
              <div className="h-[200px] relative overflow-hidden">
                <img 
                  src={story.image} 
                  alt={story.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center text-[#4A646C] text-xs font-semibold uppercase tracking-wider mb-2">
                  <span>{story.date}</span>
                  <span className="mx-2">•</span>
                  <span>{story.readTime}</span>
                </div>
                <h3 className="text-xl font-bold text-[#004A55] mb-2 group-hover:text-[#00B074] transition-colors leading-snug">
                  {story.title}
                </h3>
                <p className="text-[#4A646C] text-sm leading-relaxed mb-4 line-clamp-3">
                  {story.excerpt}
                </p>
                <div className="mt-auto">
                  <button className="text-[#004A55] font-bold text-sm uppercase flex items-center group-hover:text-[#00B074] transition-colors">
                    Read Story 
                    <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default SuccessStories;
