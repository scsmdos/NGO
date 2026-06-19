import React, { useState } from 'react';

const Insights = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Success Stories', 'News & Updates', 'Publications'];

  const articles = [
    {
      id: 1,
      category: 'Success Stories',
      title: 'How Solar Irrigation Changed Lives in Rural Bihar',
      date: 'June 15, 2026',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      excerpt: 'Discover how the introduction of solar-powered water pumps has doubled the agricultural yield for over 500 farmers.'
    },
    {
      id: 2,
      category: 'News & Updates',
      title: 'Maa Kalawati Seva Sansthan Wins National NGO Award',
      date: 'May 22, 2026',
      readTime: '3 min read',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      excerpt: 'We are honored to receive the prestigious National Social Impact Award for our sustained efforts in rural transformation.'
    },
    {
      id: 3,
      category: 'Publications',
      title: 'Annual Impact Report 2025-2026',
      date: 'April 10, 2026',
      readTime: '10 min read',
      image: 'https://images.unsplash.com/photo-1434626881859-194d67b2b86f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      excerpt: 'A comprehensive overview of our financials, key milestones, and the millions of lives touched across the country.'
    },
    {
      id: 4,
      category: 'Success Stories',
      title: 'Empowering Women: The Journey of Shakti SHG',
      date: 'March 05, 2026',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      excerpt: 'Follow the inspiring journey of 20 women who built a successful handicraft business from scratch.'
    },
    {
      id: 5,
      category: 'News & Updates',
      title: 'Mega Health Camp Organized in 10 Districts',
      date: 'February 18, 2026',
      readTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      excerpt: 'Over 50,000 villagers received free medical checkups and medicines during our latest state-wide health drive.'
    },
    {
      id: 6,
      category: 'Publications',
      title: 'Research Paper: Sustainable Agriculture Models',
      date: 'January 12, 2026',
      readTime: '15 min read',
      image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      excerpt: 'An in-depth academic look into the organic farming practices introduced in our adopted villages.'
    }
  ];

  const filteredArticles = activeCategory === 'All' 
    ? articles 
    : articles.filter(a => a.category === activeCategory);

  return (
    <div className="bg-[#FAF9F6] min-h-screen pt-10 pb-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#004A55] mb-6">Insights & Stories</h1>
          <p className="text-[#4A646C] text-lg">
            Stay updated with our latest news, dive into detailed publications, and read inspiring success stories from the ground.
          </p>
        </div>

        {/* Categories Filter (Mobile Responsive) */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full text-sm md:text-base font-bold transition-all whitespace-nowrap ${
                activeCategory === category 
                  ? 'bg-[#004A55] text-white shadow-md' 
                  : 'bg-white text-[#4A646C] border border-gray-200 hover:border-[#00B074] hover:text-[#00B074]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredArticles.map((article) => (
            <div key={article.id} className="bg-white rounded-[24px] overflow-hidden shadow-sm border border-gray-100 group hover:shadow-xl transition-all duration-300 flex flex-col">
              <div className="h-[240px] relative overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#00B074] text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
                    {article.category}
                  </span>
                </div>
              </div>
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <div className="flex items-center text-[#4A646C] text-xs font-semibold uppercase tracking-wider mb-3">
                  <span>{article.date}</span>
                  <span className="mx-2">•</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-[#004A55] mb-3 group-hover:text-[#00B074] transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="text-[#4A646C] text-sm leading-relaxed mb-6 line-clamp-3">
                  {article.excerpt}
                </p>
                <div className="mt-auto">
                  <button className="text-[#004A55] font-bold text-sm tracking-widest uppercase flex items-center group-hover:text-[#00B074] transition-colors">
                    Read More 
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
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

export default Insights;
