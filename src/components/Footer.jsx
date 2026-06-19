import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

const Footer = () => {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <footer className="w-full bg-[#FAF9F6] pt-6 pb-0">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main White Box */}
        <div className="bg-white rounded-t-[32px] px-5 py-8 md:px-12 md:py-10 relative overflow-hidden shadow-sm border border-gray-100 border-b-0">
          
          {/* Mobile Accordion View */}
          <div className="flex flex-col lg:hidden mb-8">
            
            {/* About Us */}
            <div className="border-b border-gray-100">
              <button onClick={() => toggleSection('about')} className="w-full py-3.5 flex justify-between items-center text-left">
                <span className="font-bold text-[14px] text-[#004A55]">About Us</span>
                <svg className={`w-4 h-4 text-[#004A55] transition-transform ${openSection === 'about' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </button>
              <div className={`${openSection === 'about' ? 'flex' : 'hidden'} flex-col space-y-3 pb-4 px-1 text-[13px] text-[#004A55]`}>
                <Link to="/about/chairperson">Our Chairperson</Link>
                <Link to="/about/impact">Our Impact & Reach</Link>
                <Link to="/about/story">Our Story</Link>
                <Link to="/about/annual-report">Annual Report</Link>
                <Link to="/about/what-we-do">What We Do</Link>
                <Link to="/about/awards">Awards</Link>
              </div>
            </div>

            {/* What We Do */}
            <div className="border-b border-gray-100">
              <button onClick={() => toggleSection('whatwedo')} className="w-full py-3.5 flex justify-between items-center text-left">
                <span className="font-bold text-[14px] text-[#004A55]">What We Do</span>
                <svg className={`w-4 h-4 text-[#004A55] transition-transform ${openSection === 'whatwedo' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </button>
              <div className={`${openSection === 'whatwedo' ? 'flex' : 'hidden'} flex-col space-y-3 pb-4 px-1 text-[13px] text-[#004A55]`}>
                <Link to="/what-we-do/rural-transformation">Rural Transformation</Link>
                <Link to="/what-we-do/education">Education</Link>
                <Link to="/what-we-do/health">Health</Link>
                <Link to="/what-we-do/sports">Sports for Development</Link>
                <Link to="/what-we-do/disaster-management">Disaster Management</Link>
                <Link to="/what-we-do/women-empowerment">Women Empowerment</Link>
                <Link to="/what-we-do/art-culture">Arts, Culture & Heritage</Link>
                <Link to="/what-we-do/environment">Environment & Animal Welfare</Link>
                <Link to="/what-we-do/urban-renewal">Urban Renewal</Link>
              </div>
            </div>

            {/* Insights */}
            <div className="border-b border-gray-100">
              <button onClick={() => toggleSection('insights')} className="w-full py-3.5 flex justify-between items-center text-left">
                <span className="font-bold text-[14px] text-[#004A55]">Insights</span>
                <svg className={`w-4 h-4 text-[#004A55] transition-transform ${openSection === 'insights' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </button>
              <div className={`${openSection === 'insights' ? 'flex' : 'hidden'} flex-col space-y-3 pb-4 px-1 text-[13px] text-[#004A55]`}>
                <Link to="/insights/blogs">Experts Speak</Link>
                <Link to="/insights/success-stories">Stories About Our Work</Link>
                <Link to="/insights/publications">Publications</Link>
              </div>
            </div>

            {/* Media */}
            <div className="border-b border-gray-100">
              <button onClick={() => toggleSection('media')} className="w-full py-3.5 flex justify-between items-center text-left">
                <span className="font-bold text-[14px] text-[#004A55]">Media</span>
                <svg className={`w-4 h-4 text-[#004A55] transition-transform ${openSection === 'media' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </button>
              <div className={`${openSection === 'media' ? 'flex' : 'hidden'} flex-col space-y-3 pb-4 px-1 text-[13px] text-[#004A55]`}>
                <Link to="/insights/press-releases">Media Releases</Link>
                <Link to="/media">Events</Link>
                <Link to="/media">Videos</Link>
                <Link to="/insights/news-updates">Updates</Link>
              </div>
            </div>

            {/* Quick Links */}
            <div className="border-b border-gray-100">
              <button onClick={() => toggleSection('quicklinks')} className="w-full py-3.5 flex justify-between items-center text-left">
                <span className="font-bold text-[14px] text-[#004A55]">Quick Links</span>
                <svg className={`w-4 h-4 text-[#004A55] transition-transform ${openSection === 'quicklinks' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </button>
              <div className={`${openSection === 'quicklinks' ? 'flex' : 'hidden'} flex-col space-y-3 pb-4 px-1 text-[13px] text-[#004A55]`}>
                <Link to="/quick-links/scholarships">Scholarships</Link>
                <Link to="/quick-links/youth-sports">Youth Sports</Link>
                <Link to="/quick-links/hospital">Hospital</Link>
                <Link to="/quick-links/skilling-academy">Skilling Academy</Link>
                <Link to="/quick-links/vantara">Vantara</Link>
              </div>
            </div>

            {/* Standalone Links */}
            <Link to="/careers" className="block w-full py-3.5 text-left border-b border-gray-100 font-bold text-[14px] text-[#004A55]">Careers</Link>
            <Link to="/contact" className="block w-full py-3.5 text-left border-b border-gray-100 font-bold text-[14px] text-[#004A55]">Contact Us</Link>
            <Link to="/caution-notice" className="block w-full py-3.5 text-left font-bold text-[14px] text-[#004A55]">Caution Notice</Link>
          </div>

          {/* Desktop Grid View */}
          <div className="hidden lg:grid grid-cols-5 gap-4 text-[#004A55] mb-8">
            
            {/* Column 1 */}
            <div className="flex flex-col space-y-2 text-[15px]">
              <h4 className="font-bold mb-1 text-[16px]">About Us</h4>
              <Link to="/about/chairperson" className="hover:text-[#00B074] transition-colors">Our Chairperson</Link>
              <Link to="/about/impact" className="hover:text-[#00B074] transition-colors">Our Impact & Reach</Link>
              <Link to="/about/story" className="hover:text-[#00B074] transition-colors">Our Story</Link>
              <Link to="/about/annual-report" className="hover:text-[#00B074] transition-colors">Annual Report</Link>
              <Link to="/about/what-we-do" className="hover:text-[#00B074] transition-colors">What We Do</Link>
              <Link to="/about/awards" className="hover:text-[#00B074] transition-colors">Awards</Link>
              
              <div className="pt-4 space-y-3">
                <Link to="/careers" className="font-bold text-[16px] block hover:text-[#00B074] transition-colors">Careers</Link>
                <Link to="/contact" className="font-bold text-[16px] block hover:text-[#00B074] transition-colors">Contact Us</Link>
                <Link to="/caution-notice" className="font-bold text-[16px] block hover:text-[#00B074] transition-colors">Caution Notice</Link>
              </div>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col space-y-2 text-[15px]">
              <h4 className="font-bold mb-1 text-[16px]">What We Do</h4>
              <Link to="/what-we-do/rural-transformation" className="hover:text-[#00B074] transition-colors">Rural Transformation</Link>
              <Link to="/what-we-do/education" className="hover:text-[#00B074] transition-colors">Education</Link>
              <Link to="/what-we-do/health" className="hover:text-[#00B074] transition-colors">Health</Link>
              <Link to="/what-we-do/sports" className="hover:text-[#00B074] transition-colors">Sports for Development</Link>
              <Link to="/what-we-do/disaster-management" className="hover:text-[#00B074] transition-colors">Disaster Management</Link>
              <Link to="/what-we-do/women-empowerment" className="hover:text-[#00B074] transition-colors">Women Empowerment</Link>
              <Link to="/what-we-do/art-culture" className="hover:text-[#00B074] transition-colors">Arts, Culture & Heritage</Link>
              <Link to="/what-we-do/environment" className="hover:text-[#00B074] transition-colors">Environment & Animal Welfare</Link>
              <Link to="/what-we-do/urban-renewal" className="hover:text-[#00B074] transition-colors">Urban Renewal</Link>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col space-y-2 text-[15px]">
              <h4 className="font-bold mb-1 text-[16px]">Insights</h4>
              <Link to="/insights/blogs" className="hover:text-[#00B074] transition-colors">Experts Speak</Link>
              <Link to="/insights/success-stories" className="hover:text-[#00B074] transition-colors">Stories About Our Work</Link>
              <Link to="/insights/publications" className="hover:text-[#00B074] transition-colors">Publications</Link>
              
              <h4 className="font-bold pt-4 mb-1 text-[16px]">Media</h4>
              <Link to="/insights/press-releases" className="hover:text-[#00B074] transition-colors">Media Releases</Link>
              <Link to="/media" className="hover:text-[#00B074] transition-colors">Events</Link>
              <Link to="/media" className="hover:text-[#00B074] transition-colors">Videos</Link>
              <Link to="/insights/news-updates" className="hover:text-[#00B074] transition-colors">Updates</Link>
            </div>

            {/* Column 4 */}
            <div className="flex flex-col space-y-2 text-[15px]">
              <h4 className="font-bold mb-1 text-[16px]">Quick Links</h4>
              <Link to="/quick-links/scholarships" className="hover:text-[#00B074] transition-colors">Scholarships</Link>
              <Link to="/quick-links/youth-sports" className="hover:text-[#00B074] transition-colors">Youth Sports</Link>
              <Link to="/quick-links/hospital" className="hover:text-[#00B074] transition-colors">Hospital</Link>
              <Link to="/quick-links/skilling-academy" className="hover:text-[#00B074] transition-colors">Skilling Academy</Link>
              <Link to="/quick-links/vantara" className="hover:text-[#00B074] transition-colors">Vantara</Link>
            </div>

            {/* Column 5: Contact Desktop */}
            <div className="flex flex-col text-[15px]">
              <img src={logo} alt="Maa Kalawati Seva Sansthan" className="h-12 w-auto object-contain mb-4 self-start" />
              <h4 className="font-bold mb-2 text-[16px]">Contact Address</h4>
              <p className="leading-snug mb-3 text-[#004A55]/90">
                <span className="font-bold">Maa Kalawati Seva Sansthan:</span><br/>
                Rajputana Muhalla Dehri on Sone,<br/>
                Rohtas, Bihar 821307
              </p>
              <p className="leading-snug mb-1 text-[#004A55]/90 font-bold">
                +91 92963 81495
              </p>
              <a href="mailto:info@mkss.co.in" className="text-[#0070B8] hover:underline mb-6 block">
                info@mkss.co.in
              </a>
            </div>
          </div>

          {/* Social Icons & Mobile Logo Area */}
          <div className="flex flex-col lg:hidden mb-6 pt-4">
            <img src={logo} alt="Maa Kalawati Seva Sansthan" className="h-14 w-auto object-contain mb-6 self-start" />
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 rounded-full bg-[#004A55] flex items-center justify-center text-white shadow-sm" aria-label="Facebook">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-[#004A55] flex items-center justify-center text-white shadow-sm" aria-label="X (Twitter)">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-[#004A55] flex items-center justify-center text-white shadow-sm" aria-label="LinkedIn">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-[#004A55] flex items-center justify-center text-white shadow-sm" aria-label="Instagram">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-[#004A55] flex items-center justify-center text-white shadow-sm" aria-label="YouTube">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29.01 29.01 0 001 11.75a29.01 29.01 0 00.46 5.33 2.78 2.78 0 001.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29.01 29.01 0 00.46-5.33 29.01 29.01 0 00-.46-5.33zM9.75 15.02V8.48L15.5 11.75l-5.75 3.27z"></path></svg>
              </a>
            </div>
          </div>
          
          {/* Desktop Socials (Hidden on mobile) */}
          <div className="hidden lg:flex gap-3 absolute bottom-12 right-12">
            <a href="#" className="w-[34px] h-[34px] rounded-full bg-[#004A55] flex items-center justify-center text-white hover:bg-[#00B074] transition-colors shadow-sm" aria-label="Facebook">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path></svg>
            </a>
            <a href="#" className="w-[34px] h-[34px] rounded-full bg-[#004A55] flex items-center justify-center text-white hover:bg-[#00B074] transition-colors shadow-sm" aria-label="X (Twitter)">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path></svg>
            </a>
            <a href="#" className="w-[34px] h-[34px] rounded-full bg-[#004A55] flex items-center justify-center text-white hover:bg-[#00B074] transition-colors shadow-sm" aria-label="LinkedIn">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="#" className="w-[34px] h-[34px] rounded-full bg-[#004A55] flex items-center justify-center text-white hover:bg-[#00B074] transition-colors shadow-sm" aria-label="Instagram">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="#" className="w-[34px] h-[34px] rounded-full bg-[#004A55] flex items-center justify-center text-white hover:bg-[#00B074] transition-colors shadow-sm" aria-label="YouTube">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29.01 29.01 0 001 11.75a29.01 29.01 0 00.46 5.33 2.78 2.78 0 001.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29.01 29.01 0 00.46-5.33 29.01 29.01 0 00-.46-5.33zM9.75 15.02V8.48L15.5 11.75l-5.75 3.27z"></path></svg>
            </a>
          </div>

          {/* Bottom Bar: Copyright & Decorative Leaves */}
          <div className="mt-4 md:mt-10 pt-4 md:pt-6 border-t border-gray-100 flex flex-col md:flex-row items-start md:items-center justify-between lg:justify-center gap-2 md:gap-4 text-[#004A55] text-[11px] md:text-[14px] font-medium relative z-10">
            <div className="flex gap-2">
              <Link to="/terms-conditions" className="hover:text-[#00B074] transition-colors">Terms & Conditions</Link>
              <span className="text-[#004A55]">•</span>
              <Link to="/privacy-policy" className="hover:text-[#00B074] transition-colors">Privacy Policy</Link>
            </div>
            <span>© 2026 Maa Kalawati Seva Sansthan. All rights reserved</span>
            <span className="hidden md:inline text-gray-300">|</span>
          </div>
          
          {/* Decorative Leaves Bottom Right */}
          <div className="absolute -bottom-12 -right-8 flex opacity-80 pointer-events-none z-0">
            <div className="w-48 h-48 bg-[#34A853] rounded-tl-full rounded-br-full transform -rotate-[30deg] mix-blend-multiply opacity-60"></div>
            <div className="w-40 h-40 bg-[#238B45] rounded-tl-full rounded-br-full transform rotate-12 -ml-24 -mt-8 mix-blend-multiply opacity-60"></div>
          </div>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;
