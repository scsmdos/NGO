import React from 'react';

const Contact = () => {
  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      
      {/* Hero Section */}
      <div className="relative h-[40vh] md:h-[50vh] bg-[#004A55] flex items-center justify-center overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#00B074] rounded-full mix-blend-multiply filter blur-3xl opacity-30 translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#00B074] rounded-full mix-blend-multiply filter blur-3xl opacity-30 -translate-x-1/2 translate-y-1/2"></div>
        
        <div className="relative z-10 text-center px-4">
          <span className="text-[#00B074] font-bold tracking-widest uppercase text-sm mb-4 block">Get In Touch</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
            Contact Us
          </h1>
          <p className="text-gray-200 text-lg md:text-xl font-medium max-w-2xl mx-auto">
            Have a question, want to volunteer, or looking to partner with us? We'd love to hear from you.
          </p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Contact Info Grid */}
          <div className="lg:w-5/12 space-y-6">
            <div>
              <h2 className="text-3xl font-serif font-bold text-[#004A55] mb-2">Our Office</h2>
              <p className="text-[#4A646C] mb-8">Reach out to us through any of the following channels.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4">
              <div className="w-12 h-12 bg-[#00B074]/10 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-[#00B074]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              </div>
              <div>
                <h3 className="font-bold text-[#004A55] mb-1">Head Office</h3>
                <p className="text-[#4A646C] text-sm leading-relaxed">
                  Maa Kalawati Seva Sansthan,<br />
                  Rajputana Muhalla Dehri on Sone,<br />
                  Rohtas, Bihar 821307
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4">
              <div className="w-12 h-12 bg-[#00B074]/10 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-[#00B074]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
              </div>
              <div>
                <h3 className="font-bold text-[#004A55] mb-1">Phone</h3>
                <p className="text-[#4A646C] text-sm leading-relaxed">
                  +91 92963 81495
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4">
              <div className="w-12 h-12 bg-[#00B074]/10 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-[#00B074]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </div>
              <div>
                <h3 className="font-bold text-[#004A55] mb-1">Email</h3>
                <p className="text-[#4A646C] text-sm leading-relaxed">
                  info@mkss.co.in
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:w-7/12">
            <div className="bg-white p-8 md:p-10 rounded-[32px] shadow-sm border border-gray-100">
              <h3 className="text-2xl font-serif font-bold text-[#004A55] mb-6">Send us a Message</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#004A55] mb-2">First Name</label>
                    <input type="text" className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#EAE6DA] rounded-xl focus:outline-none focus:border-[#00B074] focus:ring-1 focus:ring-[#00B074] transition-colors" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#004A55] mb-2">Last Name</label>
                    <input type="text" className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#EAE6DA] rounded-xl focus:outline-none focus:border-[#00B074] focus:ring-1 focus:ring-[#00B074] transition-colors" placeholder="Doe" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-[#004A55] mb-2">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#EAE6DA] rounded-xl focus:outline-none focus:border-[#00B074] focus:ring-1 focus:ring-[#00B074] transition-colors" placeholder="john@example.com" />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#004A55] mb-2">Subject</label>
                  <select className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#EAE6DA] rounded-xl focus:outline-none focus:border-[#00B074] focus:ring-1 focus:ring-[#00B074] transition-colors text-[#4A646C]">
                    <option>General Inquiry</option>
                    <option>Volunteer Opportunities</option>
                    <option>Donation Information</option>
                    <option>Partnership Proposal</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#004A55] mb-2">Message</label>
                  <textarea rows="4" className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#EAE6DA] rounded-xl focus:outline-none focus:border-[#00B074] focus:ring-1 focus:ring-[#00B074] transition-colors" placeholder="How can we help you?"></textarea>
                </div>

                <button type="button" className="w-full bg-[#004A55] text-white font-bold tracking-widest uppercase py-4 rounded-xl hover:bg-[#00B074] transition-colors">
                  Send Message
                </button>
              </form>
            </div>
          </div>
          
        </div>

        {/* Map Placeholder */}
        <div className="mt-20 rounded-3xl overflow-hidden shadow-sm h-[400px] relative bg-gray-200">
          <div className="absolute inset-0 flex items-center justify-center flex-col text-[#4A646C]">
            <svg className="w-16 h-16 text-[#00B074] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path></svg>
            <p className="font-bold text-xl mb-2">Google Map Integration</p>
            <p className="text-sm">Replace this section with an actual Google Maps iframe.</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;
