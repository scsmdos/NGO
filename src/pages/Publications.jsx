import React from 'react';

const Publications = () => {
  const publications = [
    {
      id: 1,
      title: 'Annual Impact Report 2025-2026',
      date: 'April 10, 2026',
      type: 'Annual Report',
      image: 'https://images.unsplash.com/photo-1434626881859-194d67b2b86f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      excerpt: 'A comprehensive overview of our financials, key milestones, and the millions of lives touched across the country.'
    },
    {
      id: 2,
      title: 'Research Paper: Sustainable Agriculture Models',
      date: 'January 12, 2026',
      type: 'Research',
      image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      excerpt: 'An in-depth academic look into the organic farming practices introduced in our adopted villages.'
    },
    {
      id: 3,
      title: 'Whitepaper: Digital Literacy in Rural India',
      date: 'September 05, 2025',
      type: 'Whitepaper',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      excerpt: 'Analyzing the bridging of the digital divide through localized community learning centers.'
    }
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen pt-12 pb-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[#00B074] font-bold tracking-widest uppercase text-sm mb-3 block">Insights</span>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#004A55] mb-4">Publications</h1>
          <p className="text-[#4A646C] text-base md:text-lg">
            Research papers, annual reports, and in-depth studies on rural development and social impact.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {publications.map((pub) => (
            <div key={pub.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group hover:shadow-xl transition-all duration-300 flex flex-col">
              <div className="h-[200px] relative overflow-hidden bg-gray-100 flex items-center justify-center p-6">
                 <img 
                  src={pub.image} 
                  alt={pub.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 absolute inset-0 opacity-20"
                />
                <div className="relative z-10 bg-white p-4 shadow-md text-center rounded">
                  <span className="block text-[#004A55] font-bold text-lg">PDF</span>
                  <span className="block text-gray-500 text-xs uppercase">{pub.type}</span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center text-[#4A646C] text-xs font-semibold uppercase tracking-wider mb-2">
                  <span>{pub.date}</span>
                </div>
                <h3 className="text-xl font-bold text-[#004A55] mb-2 group-hover:text-[#00B074] transition-colors leading-snug">
                  {pub.title}
                </h3>
                <p className="text-[#4A646C] text-sm leading-relaxed mb-4 line-clamp-3">
                  {pub.excerpt}
                </p>
                <div className="mt-auto">
                  <button className="text-[#004A55] font-bold text-sm uppercase flex items-center group-hover:text-[#00B074] transition-colors">
                    Download PDF 
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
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

export default Publications;
