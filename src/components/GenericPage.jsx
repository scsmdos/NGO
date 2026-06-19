import React from 'react';

const GenericPage = ({ title, subtitle, image }) => {
  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[40vh] md:h-[50vh] bg-[#004A55] flex items-center justify-center overflow-hidden">
        {image && (
          <>
            <img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#004A55] via-transparent to-transparent opacity-80"></div>
          </>
        )}
        {!image && (
          <>
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#00B074] rounded-full mix-blend-multiply filter blur-3xl opacity-30 translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#00B074] rounded-full mix-blend-multiply filter blur-3xl opacity-30 -translate-x-1/2 translate-y-1/2"></div>
          </>
        )}
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-10">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
            {title}
          </h1>
          {subtitle && (
            <p className="text-gray-200 text-lg md:text-xl font-medium">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-white p-8 md:p-12 rounded-[32px] shadow-sm border border-gray-100 prose prose-lg max-w-none text-[#4A646C]">
          <h2 className="text-3xl font-bold text-[#004A55] mb-6 border-b border-gray-100 pb-4">Information: {title}</h2>
          
          <p className="text-lg leading-relaxed mb-6">
            Welcome to the <strong>{title}</strong> page of Maa Kalawati Seva Sansthan. This section is dedicated to ensuring that we provide transparent, comprehensive, and up-to-date information regarding our initiatives, facilities, and policies.
          </p>
          
          <div className="bg-[#00B074]/10 p-6 rounded-2xl mb-8 border border-[#00B074]/20">
            <h3 className="text-xl font-bold text-[#004A55] mb-3 flex items-center gap-2">
              <svg className="w-6 h-6 text-[#00B074]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              Content Update in Progress
            </h3>
            <p className="m-0 text-[#004A55]/80 text-base">
              Please note that the detailed legal or informational content for this specific section is currently being drafted and updated by our team. We are working hard to bring you all the relevant guidelines and details associated with this page.
            </p>
          </div>

          <h3 className="text-2xl font-bold text-[#004A55] mb-4 mt-8">What you can expect here:</h3>
          <ul className="space-y-3 mb-8 list-none pl-0">
            <li className="flex items-start gap-3">
              <svg className="w-6 h-6 text-[#00B074] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              <span>Comprehensive guidelines and framework structure.</span>
            </li>
            <li className="flex items-start gap-3">
              <svg className="w-6 h-6 text-[#00B074] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              <span>Impact metrics, success stories, and associated news.</span>
            </li>
            <li className="flex items-start gap-3">
              <svg className="w-6 h-6 text-[#00B074] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              <span>Clear ways you can get involved, volunteer, or benefit directly from this initiative.</span>
            </li>
          </ul>

          <p className="text-lg leading-relaxed mt-10 p-6 bg-gray-50 rounded-2xl italic text-center text-gray-500 border border-gray-100">
            Check back soon for the full details. If you have any urgent queries regarding <strong>{title}</strong>, please feel free to reach out to us via our Contact Us page.
          </p>
        </div>
      </div>
    </div>
  );
};

export default GenericPage;
