import React, { useState } from 'react';

const Media = () => {
  const [activeTab, setActiveTab] = useState('Photos');

  const photos = [
    { id: 1, url: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Flood Relief Camp' },
    { id: 2, url: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Women Empowerment Workshop' },
    { id: 3, url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Smart Classroom Launch' },
    { id: 4, url: 'https://images.unsplash.com/photo-1584515933487-779824d29309?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Mega Health Checkup' },
    { id: 5, url: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Solar Irrigation Project' },
    { id: 6, url: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Volunteer Plantation Drive' }
  ];

  const videos = [
    { id: 1, url: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'A Day in the Life of a Field Worker', duration: '5:20' },
    { id: 2, url: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Rural Sports Tournament Highlights', duration: '3:45' },
    { id: 3, url: 'https://images.unsplash.com/photo-1519999482648-25049ddd37b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Transforming Slums: A Mini Documentary', duration: '12:10' }
  ];

  const press = [
    { id: 1, publication: 'The Daily Chronicle', headline: 'Maa Kalawati Seva Sansthan Honored with National Award', date: 'May 2026' },
    { id: 2, publication: 'Rural Voice', headline: 'Solar Pumps Changing the Face of Bihar Agriculture', date: 'January 2026' },
    { id: 3, publication: 'Global Impact Magazine', headline: 'Top 10 Grassroots Organizations in India', date: 'November 2025' }
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      
      {/* Hero Section */}
      <div className="relative h-[50vh] md:h-[60vh] bg-black">
        <img 
          src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="Media Center" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div className="max-w-[800px]">
            <span className="text-[#00B074] font-bold tracking-widest uppercase text-sm mb-4 block">Media Center</span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
              Our Impact in Focus
            </h1>
            <p className="text-gray-200 text-lg md:text-xl font-medium">
              Explore the visual journey of our interventions and see our coverage in the news.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16 border-b border-gray-200 pb-2">
          {['Photos', 'Videos', 'Press Coverage'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-3 text-lg font-bold transition-all relative ${
                activeTab === tab 
                  ? 'text-[#004A55]' 
                  : 'text-[#4A646C] hover:text-[#00B074]'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-[-2px] left-0 w-full h-1 bg-[#00B074] rounded-t-md"></div>
              )}
            </button>
          ))}
        </div>

        {/* Content Sections */}
        <div className="min-h-[50vh]">
          
          {/* Photos Tab */}
          {activeTab === 'Photos' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up">
              {photos.map((photo) => (
                <div key={photo.id} className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="h-[300px]">
                    <img src={photo.url} alt={photo.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <div className="p-6">
                      <h3 className="text-white text-lg font-bold">{photo.title}</h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Videos Tab */}
          {activeTab === 'Videos' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in-up">
              {videos.map((video) => (
                <div key={video.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group cursor-pointer border border-gray-100">
                  <div className="h-[220px] relative">
                    <img src={video.url} alt={video.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <div className="w-16 h-16 bg-[#00B074]/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"></path></svg>
                      </div>
                    </div>
                    <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs font-bold px-2 py-1 rounded">
                      {video.duration}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#004A55] group-hover:text-[#00B074] transition-colors">{video.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Press Coverage Tab */}
          {activeTab === 'Press Coverage' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up">
              {press.map((item) => (
                <div key={item.id} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-4">
                    <span className="text-[#00B074] font-bold uppercase tracking-wider text-sm">{item.publication}</span>
                    <span className="text-gray-400 text-sm font-medium">{item.date}</span>
                  </div>
                  <h3 className="text-xl font-serif font-bold text-[#004A55] mb-4 leading-snug">
                    "{item.headline}"
                  </h3>
                  <button className="text-[#004A55] font-bold text-sm uppercase flex items-center hover:text-[#00B074] transition-colors">
                    Read Article 
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                  </button>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Media;
