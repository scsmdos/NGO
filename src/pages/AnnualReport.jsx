import React from 'react';

const AnnualReport = () => {
  const reports = [
    { year: "2024-25", title: "Scaling New Heights", image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
    { year: "2023-24", title: "Resilience in Action", image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
    { year: "2022-23", title: "A Decade of Impact", image: "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
    { year: "2021-22", title: "Rebuilding Communities", image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" }
  ];

  return (
    <div className="pt-20 pb-20 bg-[#FAF9F6] min-h-[80vh]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#004A55] mb-6">
            Annual Reports
          </h1>
          <p className="text-[#4A646C] text-lg max-w-2xl mx-auto">
            Transparency and accountability are at the core of our operations. Explore our annual reports to dive deep into our financials, achievements, and future roadmap.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reports.map((report, index) => (
            <div key={index} className="bg-white rounded-[24px] shadow-sm border border-gray-100 overflow-hidden group cursor-pointer hover:shadow-lg transition-all">
              <div className="h-[200px] overflow-hidden relative">
                <img src={report.image} alt={`Report ${report.year}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="bg-[#00B074] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">PDF Report</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#004A55] mb-1">{report.year}</h3>
                <p className="text-[#4A646C] font-medium mb-6 line-clamp-1">{report.title}</p>
                <button className="w-full py-3 flex items-center justify-center gap-2 border-2 border-[#004A55] text-[#004A55] rounded-xl font-bold text-sm uppercase group-hover:bg-[#004A55] group-hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default AnnualReport;
