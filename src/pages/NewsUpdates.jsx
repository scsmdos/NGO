import React from 'react';

const NewsUpdates = () => {
  const newsItems = [
    {
      id: 1,
      title: 'Maa Kalawati Seva Sansthan Wins National NGO Award',
      date: 'May 22, 2026',
      category: 'Award',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      excerpt: 'We are honored to receive the prestigious National Social Impact Award for our sustained efforts in rural transformation.'
    },
    {
      id: 2,
      title: 'Mega Health Camp Organized in 10 Districts',
      date: 'February 18, 2026',
      category: 'Event',
      image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      excerpt: 'Over 50,000 villagers received free medical checkups and medicines during our latest state-wide health drive.'
    },
    {
      id: 3,
      title: 'Launch of New Skilling Center in Patna',
      date: 'November 10, 2025',
      category: 'Launch',
      image: 'https://images.unsplash.com/photo-1519999482648-25049ddd37b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      excerpt: 'Our new facility will train over 2,000 youth annually in digital literacy and vocational skills.'
    }
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen pt-12 pb-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[#00B074] font-bold tracking-widest uppercase text-sm mb-3 block">Insights</span>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#004A55] mb-4">News & Updates</h1>
          <p className="text-[#4A646C] text-base md:text-lg">
            Catch up on the latest events, announcements, and milestones from our organization.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {newsItems.map((news) => (
            <div key={news.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group hover:shadow-xl transition-all duration-300 flex flex-col">
              <div className="h-[200px] relative overflow-hidden">
                <img 
                  src={news.image} 
                  alt={news.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#004A55] text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wider">
                    {news.category}
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center text-[#4A646C] text-xs font-semibold uppercase tracking-wider mb-2">
                  <span>{news.date}</span>
                </div>
                <h3 className="text-xl font-bold text-[#004A55] mb-2 group-hover:text-[#00B074] transition-colors leading-snug">
                  {news.title}
                </h3>
                <p className="text-[#4A646C] text-sm leading-relaxed mb-4 line-clamp-3">
                  {news.excerpt}
                </p>
                <div className="mt-auto">
                  <button className="text-[#004A55] font-bold text-sm uppercase flex items-center group-hover:text-[#00B074] transition-colors">
                    Read More 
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

export default NewsUpdates;
