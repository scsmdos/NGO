import React from 'react';

const Blogs = () => {
  const blogs = [
    {
      id: 1,
      title: 'Why Community Engagement is Key to Sustainable Agriculture',
      date: 'May 10, 2026',
      author: 'Dr. Ramesh Kumar',
      image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      excerpt: 'Top-down approaches rarely work in rural farming. Here is why involving the community from day one is the secret to long-term success.'
    },
    {
      id: 2,
      title: 'The Hidden Challenges of Rural Healthcare',
      date: 'April 22, 2026',
      author: 'Dr. Anita Desai',
      image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      excerpt: 'It is not just about building hospitals. It is about logistics, trust, and continuous care. A look into our mobile medical unit operations.'
    },
    {
      id: 3,
      title: '5 Ways Volunteering Changes Your Perspective on Life',
      date: 'March 14, 2026',
      author: 'Priya Sharma (Volunteer)',
      image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      excerpt: 'A first-hand account of how spending weekends teaching in a village school can transform your worldview entirely.'
    }
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen pt-12 pb-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[#00B074] font-bold tracking-widest uppercase text-sm mb-3 block">Insights</span>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#004A55] mb-4">Our Blog</h1>
          <p className="text-[#4A646C] text-base md:text-lg">
            Thoughts, perspectives, and expert opinions on social development from our team and volunteers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {blogs.map((blog) => (
            <div key={blog.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group hover:shadow-xl transition-all duration-300 flex flex-col">
              <div className="h-[200px] relative overflow-hidden">
                <img 
                  src={blog.image} 
                  alt={blog.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center text-[#4A646C] text-xs font-semibold uppercase tracking-wider mb-2">
                  <span>{blog.date}</span>
                  <span className="mx-2">•</span>
                  <span>By {blog.author}</span>
                </div>
                <h3 className="text-xl font-bold text-[#004A55] mb-2 group-hover:text-[#00B074] transition-colors leading-snug">
                  {blog.title}
                </h3>
                <p className="text-[#4A646C] text-sm leading-relaxed mb-4 line-clamp-3">
                  {blog.excerpt}
                </p>
                <div className="mt-auto">
                  <button className="text-[#004A55] font-bold text-sm uppercase flex items-center group-hover:text-[#00B074] transition-colors">
                    Read Article 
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

export default Blogs;
