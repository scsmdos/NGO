import React from 'react';

const mainArticle = {
  category: "COMMUNITY OUTREACH",
  title: "Maa Kalawati Seva Sansthan organizes mega health camp for underprivileged families",
  description: "Bihar: Our recent health camp at the community center witnessed an overwhelming response, as over 5,000 individuals received free medical checkups, medicines, and consultations from top specialist doctors.",
  image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
};

const smallArticles = [
  {
    id: 1,
    category: "EDUCATION INITIATIVE",
    title: "New scholarship program launched for bright students in rural areas",
    location: "Patna",
    date: "15 Jun 2026",
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    category: "WOMEN EMPOWERMENT",
    title: "Skill development workshop empowers 200+ local women",
    location: "Gaya",
    date: "10 Jun 2026",
    image: "https://images.unsplash.com/photo-1593113630400-ea4288922497?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    category: "ENVIRONMENT",
    title: "Tree plantation drive successfully covers 5 villages in the district",
    location: "Nalanda",
    date: "05 Jun 2026",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    category: "IMPORTANT UPDATE",
    title: "Notice regarding our upcoming annual general body meeting",
    location: "Head Office",
    date: "01 Jun 2026",
    isAlert: true
  }
];

const WhatsNew = () => {
  return (
    <section className="w-full bg-[#FAF9F6] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Section Title */}
        <h2 className="text-[#004A55] text-4xl md:text-5xl font-serif font-bold mb-8">
          What's New
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          
          {/* Left Column - Large Card */}
          <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 flex flex-col group cursor-pointer hover:shadow-md transition-shadow">
            <div className="overflow-hidden h-[300px] md:h-[400px]">
              <img 
                src={mainArticle.image} 
                alt={mainArticle.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 md:p-8 flex flex-col flex-grow">
              <span className="text-[#00B074] text-xs font-bold tracking-widest uppercase mb-4">
                {mainArticle.category}
              </span>
              <h3 className="text-2xl md:text-[28px] font-serif text-[#004A55] font-semibold leading-snug mb-4 group-hover:text-[#00B074] transition-colors">
                {mainArticle.title}
              </h3>
              <p className="text-gray-600 text-[15px] leading-relaxed">
                {mainArticle.description}
              </p>
            </div>
          </div>

          {/* Right Column - Grid of 4 Small Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-6">
            {smallArticles.map((article) => (
              <div key={article.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 flex flex-col group cursor-pointer hover:shadow-md transition-shadow">
                
                {/* Image Area */}
                <div className="h-[160px] md:h-[180px] w-full overflow-hidden">
                  {article.isAlert ? (
                    <div className="w-full h-full bg-[#65A77E] flex items-center justify-center group-hover:bg-[#58966E] transition-colors">
                      <svg width="80" height="80" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-md">
                        <rect x="4" y="4" width="16" height="16" rx="4" fill="#FBBF24"/>
                        <path d="M12 8V13" stroke="#004A55" strokeWidth="2.5" strokeLinecap="round"/>
                        <circle cx="12" cy="16.5" r="1.5" fill="#004A55"/>
                      </svg>
                    </div>
                  ) : (
                    <img 
                      src={article.image} 
                      alt={article.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                </div>

                {/* Content Area */}
                <div className="p-5 flex flex-col flex-grow">
                  <span className="text-[#00B074] text-[11px] font-bold tracking-widest uppercase mb-3">
                    {article.category}
                  </span>
                  <h4 className="text-[17px] font-serif text-[#004A55] font-semibold leading-snug mb-4 flex-grow group-hover:text-[#00B074] transition-colors line-clamp-3">
                    {article.title}
                  </h4>
                  <div className="mt-auto border-t border-gray-100 pt-3 flex items-center text-gray-400 text-xs">
                    <span>{article.location}</span>
                    <span className="mx-2">|</span>
                    <span>{article.date}</span>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhatsNew;
