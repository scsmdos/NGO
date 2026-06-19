import React from 'react';

const PressReleases = () => {
  const releases = [
    {
      id: 1,
      title: 'Maa Kalawati Seva Sansthan Announces ₹10 Crore Relief Fund for Flood Victims',
      date: 'August 12, 2026',
      source: 'PR Newswire',
      excerpt: 'The organization has mobilized a massive relief effort to support over 100,000 families displaced by the recent floods.'
    },
    {
      id: 2,
      title: 'Partnership with State Government for Rural Healthcare Expansion',
      date: 'June 30, 2026',
      source: 'Official Press Release',
      excerpt: 'A new MoU has been signed to deploy 50 new Mobile Medical Units across remote districts in the state.'
    },
    {
      id: 3,
      title: 'NGO Appoints New Advisory Board Members',
      date: 'March 15, 2026',
      source: 'Official Press Release',
      excerpt: 'Three industry veterans join the board to guide the organization’s strategic vision for the next decade.'
    }
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen pt-12 pb-20">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[#00B074] font-bold tracking-widest uppercase text-sm mb-3 block">Insights</span>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#004A55] mb-4">Press Releases</h1>
          <p className="text-[#4A646C] text-base md:text-lg">
            Official statements, media coverage, and public announcements.
          </p>
        </div>

        <div className="space-y-6">
          {releases.map((release) => (
            <div key={release.id} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-3">
                <div className="flex items-center text-[#4A646C] text-xs font-semibold uppercase tracking-wider mb-2 md:mb-0">
                  <span>{release.date}</span>
                  <span className="mx-2">•</span>
                  <span className="text-[#00B074]">{release.source}</span>
                </div>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-[#004A55] mb-3 leading-snug">
                {release.title}
              </h3>
              <p className="text-[#4A646C] text-sm md:text-base leading-relaxed mb-4">
                {release.excerpt}
              </p>
              <button className="text-[#004A55] font-bold text-sm uppercase flex items-center hover:text-[#00B074] transition-colors">
                Read Full Release 
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default PressReleases;
