import React from 'react';

const Careers = () => {
  const jobs = [
    {
      id: 1,
      title: 'Program Manager - Rural Education',
      location: 'Patna, Bihar',
      type: 'Full-time',
      experience: '5+ Years',
      description: 'Lead the implementation of our Smart Classroom initiative across 50 rural schools. Manage field coordinators and liason with government bodies.'
    },
    {
      id: 2,
      title: 'Field Coordinator - Health Initiatives',
      location: 'Gaya, Bihar',
      type: 'Full-time',
      experience: '2-4 Years',
      description: 'Coordinate mobile medical units, organize health camps, and maintain community health records in assigned blocks.'
    },
    {
      id: 3,
      title: 'Communications & PR Executive',
      location: 'Delhi (Remote Hybrid)',
      type: 'Full-time',
      experience: '1-3 Years',
      description: 'Manage social media channels, write press releases, and document on-ground success stories for donor reporting.'
    },
    {
      id: 4,
      title: 'Research Analyst - Sustainable Agriculture',
      location: 'Patna, Bihar',
      type: 'Contract (1 Year)',
      experience: '3+ Years',
      description: 'Conduct impact assessment studies on organic farming interventions and publish whitepapers for policy advocacy.'
    }
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      
      {/* Hero Section */}
      <div className="relative h-[60vh] md:h-[70vh] bg-black">
        <img 
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="Careers at MKSS" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div className="max-w-[800px]">
            <span className="text-[#00B074] font-bold tracking-widest uppercase text-sm mb-4 block">Join Our Team</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight">
              Build a Career with Purpose
            </h1>
            <p className="text-gray-200 text-lg md:text-xl font-medium">
              Turn your passion for social change into a rewarding profession. Be the catalyst for rural transformation.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Why Work With Us Section */}
        <div className="mb-24 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#004A55] mb-4">Why Work With Us?</h2>
          <p className="text-[#4A646C] text-lg max-w-3xl mx-auto mb-12">
            At Maa Kalawati Seva Sansthan, we don't just offer jobs; we offer a platform to make a tangible difference in the world.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-[#00B074]/10 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-[#00B074]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              </div>
              <h3 className="text-xl font-bold text-[#004A55] mb-3">High Impact Work</h3>
              <p className="text-[#4A646C] leading-relaxed">
                Every project you manage directly improves the livelihoods of marginalized communities. See the results of your hard work on the ground.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-[#00B074]/10 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-[#00B074]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
              </div>
              <h3 className="text-xl font-bold text-[#004A55] mb-3">Inclusive Culture</h3>
              <p className="text-[#4A646C] leading-relaxed">
                We foster a collaborative, empathetic, and diverse workplace where every voice is heard and innovative ideas are encouraged.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-[#00B074]/10 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-[#00B074]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path></svg>
              </div>
              <h3 className="text-xl font-bold text-[#004A55] mb-3">Growth Opportunities</h3>
              <p className="text-[#4A646C] leading-relaxed">
                Continuous learning through workshops, field visits, and mentorship from industry veterans in the social sector.
              </p>
            </div>
          </div>
        </div>

        {/* Current Openings Section */}
        <div className="mb-20" id="openings">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 border-b border-gray-200 pb-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#004A55] mb-2">Current Openings</h2>
              <p className="text-[#4A646C]">Find a role that matches your skills and passion.</p>
            </div>
            <div className="mt-4 md:mt-0">
              <span className="bg-[#00B074]/10 text-[#00B074] font-bold px-4 py-2 rounded-full text-sm">
                {jobs.length} Open Positions
              </span>
            </div>
          </div>

          <div className="space-y-6">
            {jobs.map((job) => (
              <div key={job.id} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="md:w-2/3">
                  <h3 className="text-2xl font-bold text-[#004A55] mb-3">{job.title}</h3>
                  <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-[#4A646C] mb-4">
                    <span className="flex items-center"><svg className="w-4 h-4 mr-1 text-[#00B074]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg> {job.location}</span>
                    <span className="flex items-center"><svg className="w-4 h-4 mr-1 text-[#00B074]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg> {job.type}</span>
                    <span className="flex items-center"><svg className="w-4 h-4 mr-1 text-[#00B074]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> {job.experience}</span>
                  </div>
                  <p className="text-[#4A646C] leading-relaxed line-clamp-2 md:line-clamp-none">
                    {job.description}
                  </p>
                </div>
                <div className="md:w-1/3 flex justify-start md:justify-end">
                  <button className="px-8 py-3 bg-white border-2 border-[#004A55] text-[#004A55] font-bold uppercase tracking-widest rounded-full hover:bg-[#004A55] hover:text-white transition-colors">
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Internships & Volunteering */}
        <div className="bg-[#004A55] rounded-[40px] p-8 md:p-16 text-center text-white relative overflow-hidden" id="internships">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#00B074] rounded-full mix-blend-multiply filter blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#00B074] rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-x-1/2 translate-y-1/2"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Looking for Internships or Volunteering?</h2>
            <p className="text-gray-200 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              We offer flexible, short-term engagements for students and professionals. Gain hands-on experience in the social sector while making a real difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-10 py-4 bg-[#00B074] text-white font-bold tracking-widest uppercase rounded-full hover:bg-[#008f5e] transition-all">
                Join as Volunteer
              </button>
              <button className="px-10 py-4 bg-transparent border-2 border-white text-white font-bold tracking-widest uppercase rounded-full hover:bg-white hover:text-[#004A55] transition-all">
                Apply for Internship
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Careers;
