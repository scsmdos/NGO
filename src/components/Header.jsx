import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState('English');

  const mobileMenuData = {
    'About Us': [
      { name: "Our Chairperson", path: "/about/chairperson" },
      { name: "Our Impact & Reach", path: "/about/impact" },
      { name: "Our Story", path: "/about/story" },
      { name: "Annual Report", path: "/about/annual-report" },
      { name: "What We do", path: "/about/what-we-do" },
      { name: "Awards", path: "/about/awards" }
    ],
    'What We Do': [
      { name: "Rural Transformation", path: "/what-we-do/rural-transformation" },
      { name: "Education", path: "/what-we-do/education" },
      { name: "Health", path: "/what-we-do/health" },
      { name: "Sports for Development", path: "/what-we-do/sports" },
      { name: "Disaster Management", path: "/what-we-do/disaster-management" },
      { name: "Women Empowerment", path: "/what-we-do/women-empowerment" },
      { name: "Art, Culture & Heritage", path: "/what-we-do/art-culture" },
      { name: "Urban Renewal", path: "/what-we-do/urban-renewal" },
      { name: "Environment & Animal Welfare", path: "/what-we-do/environment" },
      { name: "Volunteering", path: "/what-we-do/volunteering" }
    ],
    'Insights': [
      { name: "Success Stories", path: "/insights/success-stories" },
      { name: "News & Updates", path: "/insights/news-updates" },
      { name: "Publications", path: "/insights/publications" },
      { name: "Press Releases", path: "/insights/press-releases" },
      { name: "Blogs", path: "/insights/blogs" }
    ],
    'Careers': [
      { name: "Current Openings", path: "/careers#openings" },
      { name: "Life at MKSS", path: "/careers" },
      { name: "Internships", path: "/careers#internships" },
      { name: "Volunteer", path: "/what-we-do/volunteering" }
    ],
    'Media': [
      { name: "Photo Gallery", path: "/media" },
      { name: "Video Gallery", path: "/media" },
      { name: "Press Coverage", path: "/media" },
      { name: "Media Toolkit", path: "/media" }
    ]
  };

  const [activeMobileDropdown, setActiveMobileDropdown] = useState(null);

  useEffect(() => {
    const match = document.cookie.match(/(^|;) ?googtrans=([^;]*)(;|$)/);
    if (match) {
      const val = match[2];
      if (val.includes('hi')) setCurrentLang('हिंदी');
      else if (val.includes('bho')) setCurrentLang('भोजपुरी');
      else setCurrentLang('English');
    }
  }, []);

  const handleLanguageChange = (lang, code) => {
    setCurrentLang(lang);
    setIsLangDropdownOpen(false);
    setIsMobileMenuOpen(false);
    const domain = window.location.hostname;
    document.cookie = `googtrans=/en/${code}; path=/; domain=${domain}`;
    document.cookie = `googtrans=/en/${code}; path=/`; 
    window.location.reload();
  };

  const navLinks = [
    { name: 'About Us', hasDropdown: true, path: '#' },
    { name: 'What We Do', hasDropdown: true, path: '#' },
    { name: 'Insights', hasDropdown: true, path: '/insights' },
    { name: 'Careers', hasDropdown: true, path: '/careers' },
    { name: 'Media', hasDropdown: true, path: '/media' },
    { name: 'Contact', hasDropdown: false, path: '/contact' },
  ];

  return (
    <header className="bg-[#FAF9F6] w-full border-b border-[#EAE6DA] sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center cursor-pointer">
            <img className="h-14 w-auto object-contain" src={logo} alt="NGO Logo" />
          </Link>

          {/* Desktop Navigation OR Search Bar */}
          {isSearchActive ? (
            <div className="hidden lg:flex flex-1 items-center justify-end h-full animate-fade-in ml-8">
              <div className="w-[70%] max-w-2xl flex items-center bg-white rounded-full px-6 py-3 border-2 border-[#00B074] shadow-sm transition-all">
                <svg className="w-5 h-5 text-[#00B074] mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input type="text" placeholder="Search for initiatives, news, reports..." className="w-full bg-transparent border-none outline-none text-[#004A55] placeholder-gray-400 font-medium" autoFocus />
                <button onClick={() => setIsSearchActive(false)} className="ml-3 text-gray-400 hover:text-[#00535e] bg-gray-100 hover:bg-gray-200 rounded-full p-1.5 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          ) : (
            <nav className="hidden lg:flex items-center space-x-7 h-full animate-fade-in">
              {navLinks.map((link) => (
                <div
                  key={link.name}
                  className="h-full flex items-center relative group"
                  onMouseEnter={() => setActiveDropdown(link.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    to={link.path}
                    className={`text-[#00535e] font-semibold text-[15px] flex items-center gap-1 h-full border-b-[3px] transition-colors ${activeDropdown === link.name ? 'border-[#00535e] text-[#003840]' : 'border-transparent hover:text-[#003840]'}`}
                  >
                    {link.name}
                    {link.hasDropdown && (
                      <svg className={`w-3.5 h-3.5 text-[#00535e] transition-transform duration-200 ${activeDropdown === link.name ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </Link>
                </div>
              ))}

              {/* Language Dropdown */}
              <div className="relative" onMouseLeave={() => setIsLangDropdownOpen(false)}>
                <button 
                  onMouseEnter={() => setIsLangDropdownOpen(true)}
                  className="flex items-center gap-1 text-[#00535e] hover:text-[#003840] font-semibold text-[15px] py-2"
                >
                  {currentLang}
                  <svg className={`w-2.5 h-2.5 ml-0.5 text-[#00535e] fill-current transition-transform ${isLangDropdownOpen ? 'rotate-180' : ''}`} viewBox="0 0 20 20">
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                  </svg>
                </button>

                {isLangDropdownOpen && (
                  <div className="absolute top-full right-0 mt-0 w-32 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50 animate-fade-in">
                    <button onClick={() => handleLanguageChange('English', 'en')} className="w-full text-left px-4 py-2 text-sm text-[#004A55] font-semibold hover:bg-[#00B074]/10 hover:text-[#00B074] transition-colors">English</button>
                    <button onClick={() => handleLanguageChange('हिंदी', 'hi')} className="w-full text-left px-4 py-2 text-sm text-[#004A55] font-semibold hover:bg-[#00B074]/10 hover:text-[#00B074] transition-colors">हिंदी</button>
                    <button onClick={() => handleLanguageChange('भोजपुरी', 'bho')} className="w-full text-left px-4 py-2 text-sm text-[#004A55] font-semibold hover:bg-[#00B074]/10 hover:text-[#00B074] transition-colors">भोजपुरी</button>
                  </div>
                )}
              </div>

              {/* Search Icon */}
              <button onClick={() => setIsSearchActive(true)} className="text-[#00535e] hover:text-[#00B074] transition-colors p-1 ml-1 cursor-pointer">
                <svg className="w-[1.25rem] h-[1.25rem]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </nav>
          )}

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center space-x-2">
            {/* Mobile Language Switcher */}
            <div className="relative">
              <button 
                onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                className="flex items-center gap-1 text-[#00535e] font-bold text-[12px] bg-white px-2 py-1.5 rounded-full border border-gray-200 shadow-sm"
              >
                {currentLang === 'English' ? 'EN' : currentLang === 'हिंदी' ? 'HI' : 'BHO'}
                <svg className={`w-2 h-2 text-[#00535e] fill-current transition-transform ${isLangDropdownOpen ? 'rotate-180' : ''}`} viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                </svg>
              </button>

              {isLangDropdownOpen && (
                <div className="absolute top-full right-0 mt-2 w-20 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50">
                  <button onClick={() => handleLanguageChange('English', 'en')} className="w-full text-center px-2 py-2 text-xs text-[#004A55] font-bold hover:bg-[#00B074]/10 hover:text-[#00B074]">EN</button>
                  <button onClick={() => handleLanguageChange('हिंदी', 'hi')} className="w-full text-center px-2 py-2 text-xs text-[#004A55] font-bold hover:bg-[#00B074]/10 hover:text-[#00B074]">HI</button>
                  <button onClick={() => handleLanguageChange('भोजपुरी', 'bho')} className="w-full text-center px-2 py-2 text-xs text-[#004A55] font-bold hover:bg-[#00B074]/10 hover:text-[#00B074]">BHO</button>
                </div>
              )}
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-[#00535e] focus:outline-none p-1 ml-1"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mega Menu for About Us */}
      <div 
        className={`hidden lg:block absolute left-0 w-full bg-white border-t border-gray-100 shadow-xl transition-all duration-300 ease-in-out overflow-hidden z-40 ${activeDropdown === 'About Us' ? 'max-h-[600px] opacity-100 visible' : 'max-h-0 opacity-0 invisible'}`}
        style={{ top: '80px' }}
        onMouseEnter={() => setActiveDropdown('About Us')}
        onMouseLeave={() => setActiveDropdown(null)}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex gap-10">
            {/* Left Column */}
            <div className="w-[28%] pr-8 border-r border-gray-200">
              <h2 className="text-4xl font-serif font-bold text-[#004A55] mb-4">About Us</h2>
              <p className="text-[#4A646C] text-[15px] leading-relaxed mb-6 font-medium">
                Led by Founder Chairperson, Maa Kalawati Seva Sansthan was set up in 2010 to provide impetus to various philanthropic initiatives across Bihar and India.
              </p>
              <a href="#" className="text-[#004A55] text-sm font-bold tracking-widest hover:text-[#00B074] transition-colors flex items-center uppercase">
                Know More 
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </a>
            </div>

            {/* Middle Column (Links Grid) */}
            <div className="w-[42%] px-4">
              <div className="grid grid-cols-2 gap-x-12 gap-y-0">
                {[
                  { name: "Our Chairperson", path: "/about/chairperson" },
                  { name: "Our Impact & Reach", path: "/about/impact" },
                  { name: "Our Story", path: "/about/story" },
                  { name: "Annual Report", path: "/about/annual-report" },
                  { name: "What We do", path: "/about/what-we-do" },
                  { name: "Awards", path: "/about/awards" }
                ].map((link, index) => (
                  <Link key={index} to={link.path} onClick={() => setActiveDropdown(null)} className="text-[#004A55] font-semibold text-[15.5px] hover:text-[#00B074] transition-colors py-4 border-b border-gray-200">
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Column (Featured) */}
            <div className="w-[30%] pl-8 border-l border-gray-200">
              <div className="bg-gray-100 rounded-xl overflow-hidden mb-5 h-[160px]">
                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Chairperson" className="w-full h-full object-cover object-top" />
              </div>
              <h3 className="text-xl font-bold text-[#004A55] mb-2 font-serif">Our Chairperson</h3>
              <p className="text-[#4A646C] text-[14px] leading-relaxed font-medium">
                Guiding our vision and initiatives is our esteemed Chairperson, whose leadership and vision inspire us to reach new heights. Her commitment to philanthropy sets the tone for our impactful contributions.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mega Menu for What We Do */}
      <div 
        className={`hidden lg:block absolute left-0 w-full bg-white border-t border-gray-100 shadow-xl transition-all duration-300 ease-in-out overflow-hidden z-40 ${activeDropdown === 'What We Do' ? 'max-h-[600px] opacity-100 visible' : 'max-h-0 opacity-0 invisible'}`}
        style={{ top: '80px' }}
        onMouseEnter={() => setActiveDropdown('What We Do')}
        onMouseLeave={() => setActiveDropdown(null)}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex gap-10">
            {/* Left Column */}
            <div className="w-[28%] pr-8 border-r border-gray-200">
              <h2 className="text-4xl font-serif font-bold text-[#004A55] mb-4">What We Do</h2>
              <p className="text-[#4A646C] text-[15px] leading-relaxed mb-6 font-medium">
                Maa Kalawati Seva Sansthan is currently focusing on Rural Transformation, Health, Education, Sports for Development, Disaster Management, Women Empowerment, Arts, Culture & Heritage, Environment & Animal Welfare and Urban Renewal.
              </p>
              <Link to="/about/what-we-do" onClick={() => setActiveDropdown(null)} className="text-[#004A55] text-sm font-bold tracking-widest hover:text-[#00B074] transition-colors flex items-center uppercase">
                Know More 
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </Link>
            </div>

            {/* Middle Column (Links Grid) */}
            <div className="w-[42%] px-4">
              <div className="grid grid-cols-2 gap-x-12 gap-y-0">
                {[
                  { name: "Rural Transformation", path: "/what-we-do/rural-transformation" },
                  { name: "Education", path: "/what-we-do/education" },
                  { name: "Health", path: "/what-we-do/health" },
                  { name: "Sports for Development", path: "/what-we-do/sports" },
                  { name: "Disaster Management", path: "/what-we-do/disaster-management" },
                  { name: "Women Empowerment", path: "/what-we-do/women-empowerment" },
                  { name: "Art, Culture & Heritage", path: "/what-we-do/art-culture" },
                  { name: "Urban Renewal", path: "/what-we-do/urban-renewal" },
                  { name: "Environment & Animal Welfare", path: "/what-we-do/environment" },
                  { name: "Volunteering", path: "/what-we-do/volunteering" }
                ].map((link, index) => (
                  <Link key={index} to={link.path} onClick={() => setActiveDropdown(null)} className="text-[#004A55] font-semibold text-[15.5px] hover:text-[#00B074] transition-colors py-3 border-b border-gray-200">
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Column (Featured) */}
            <div className="w-[30%] pl-8 border-l border-gray-200">
              <div className="bg-gray-100 rounded-xl overflow-hidden mb-5 h-[160px]">
                <img src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Rural Transformation" className="w-full h-full object-cover object-top" />
              </div>
              <h3 className="text-xl font-bold text-[#004A55] mb-2 font-serif">Rural Transformation</h3>
              <p className="text-[#4A646C] text-[14px] leading-relaxed font-medium">
                Empowering some of the most marginalised communities across rural India with innovative and sustainable solutions since 2010.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mega Menu for Insights */}
      <div 
        className={`hidden lg:block absolute left-0 w-full bg-white border-t border-gray-100 shadow-xl transition-all duration-300 ease-in-out overflow-hidden z-40 ${activeDropdown === 'Insights' ? 'max-h-[600px] opacity-100 visible' : 'max-h-0 opacity-0 invisible'}`}
        style={{ top: '80px' }}
        onMouseEnter={() => setActiveDropdown('Insights')}
        onMouseLeave={() => setActiveDropdown(null)}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex gap-10">
            {/* Left Column */}
            <div className="w-[28%] pr-8 border-r border-gray-200">
              <h2 className="text-4xl font-serif font-bold text-[#004A55] mb-4">Insights</h2>
              <p className="text-[#4A646C] text-[15px] leading-relaxed mb-6 font-medium">
                Stay informed with our latest news, delve into comprehensive research publications, and get inspired by on-ground success stories.
              </p>
              <Link to="/insights" onClick={() => setActiveDropdown(null)} className="text-[#004A55] text-sm font-bold tracking-widest hover:text-[#00B074] transition-colors flex items-center uppercase">
                View All Insights 
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </Link>
            </div>

            {/* Middle Column (Links Grid) */}
            <div className="w-[42%] px-4">
              <div className="flex flex-col gap-y-0">
                {[
                  { name: "Success Stories", path: "/insights/success-stories" },
                  { name: "News & Updates", path: "/insights/news-updates" },
                  { name: "Publications", path: "/insights/publications" },
                  { name: "Press Releases", path: "/insights/press-releases" },
                  { name: "Blogs", path: "/insights/blogs" }
                ].map((link, index) => (
                  <Link key={index} to={link.path} onClick={() => setActiveDropdown(null)} className="text-[#004A55] font-semibold text-[15.5px] hover:text-[#00B074] transition-colors py-4 border-b border-gray-200 w-1/2">
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Column (Featured) */}
            <div className="w-[30%] pl-8 border-l border-gray-200">
              <div className="bg-gray-100 rounded-xl overflow-hidden mb-5 h-[160px]">
                <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Success Story" className="w-full h-full object-cover object-top" />
              </div>
              <h3 className="text-xl font-bold text-[#004A55] mb-2 font-serif">Latest Success Story</h3>
              <p className="text-[#4A646C] text-[14px] leading-relaxed font-medium">
                How Solar Irrigation Changed Lives in Rural Bihar. Discover how clean energy is doubling agricultural yields.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mega Menu for Careers */}
      <div 
        className={`hidden lg:block absolute left-0 w-full bg-white border-t border-gray-100 shadow-xl transition-all duration-300 ease-in-out overflow-hidden z-40 ${activeDropdown === 'Careers' ? 'max-h-[600px] opacity-100 visible' : 'max-h-0 opacity-0 invisible'}`}
        style={{ top: '80px' }}
        onMouseEnter={() => setActiveDropdown('Careers')}
        onMouseLeave={() => setActiveDropdown(null)}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex gap-10">
            {/* Left Column */}
            <div className="w-[30%] pr-8 border-r border-gray-200">
              <h2 className="text-4xl font-serif font-bold text-[#004A55] mb-4">Careers</h2>
              <p className="text-[#4A646C] text-[15px] leading-relaxed mb-6 font-medium">
                Build a career with purpose. Turn your passion for social change into a rewarding profession and be the catalyst for rural transformation.
              </p>
              <Link to="/careers" onClick={() => setActiveDropdown(null)} className="text-[#004A55] text-sm font-bold tracking-widest hover:text-[#00B074] transition-colors flex items-center uppercase">
                View All Openings 
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </Link>
            </div>

            {/* Middle Column (Links Grid) */}
            <div className="w-[40%] px-4">
              <div className="flex flex-col gap-y-0">
                {[
                  { name: "Current Openings", path: "/careers#openings" },
                  { name: "Life at MKSS", path: "/careers" },
                  { name: "Internships", path: "/careers#internships" },
                  { name: "Volunteer", path: "/what-we-do/volunteering" }
                ].map((link, index) => (
                  <Link key={index} to={link.path} onClick={() => setActiveDropdown(null)} className="text-[#004A55] font-semibold text-[15.5px] hover:text-[#00B074] transition-colors py-4 border-b border-gray-200 w-2/3">
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Column (Featured) */}
            <div className="w-[30%] pl-8 border-l border-gray-200 flex flex-col justify-center">
              <div className="bg-[#004A55] rounded-2xl p-6 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#00B074] rounded-full mix-blend-multiply filter blur-2xl opacity-50 translate-x-1/2 -translate-y-1/2"></div>
                <h3 className="text-2xl font-serif font-bold mb-3 relative z-10">We're Hiring!</h3>
                <p className="text-gray-200 text-sm mb-5 relative z-10 leading-relaxed">
                  Looking for passionate Program Managers in Bihar to lead our new Smart Classroom initiatives.
                </p>
                <Link to="/careers" onClick={() => setActiveDropdown(null)} className="inline-block bg-[#00B074] text-white px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider relative z-10 hover:bg-[#008f5e] transition-colors">
                  Apply Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mega Menu for Media */}
      <div 
        className={`hidden lg:block absolute left-0 w-full bg-white border-t border-gray-100 shadow-xl transition-all duration-300 ease-in-out overflow-hidden z-40 ${activeDropdown === 'Media' ? 'max-h-[600px] opacity-100 visible' : 'max-h-0 opacity-0 invisible'}`}
        style={{ top: '80px' }}
        onMouseEnter={() => setActiveDropdown('Media')}
        onMouseLeave={() => setActiveDropdown(null)}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex gap-10">
            {/* Left Column */}
            <div className="w-[30%] pr-8 border-r border-gray-200">
              <h2 className="text-4xl font-serif font-bold text-[#004A55] mb-4">Media Center</h2>
              <p className="text-[#4A646C] text-[15px] leading-relaxed mb-6 font-medium">
                Explore the visual journey of our interventions. Watch documentaries, browse event galleries, and see our coverage in the news.
              </p>
              <Link to="/media" onClick={() => setActiveDropdown(null)} className="text-[#004A55] text-sm font-bold tracking-widest hover:text-[#00B074] transition-colors flex items-center uppercase">
                Explore Full Gallery 
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </Link>
            </div>

            {/* Middle Column (Links Grid) */}
            <div className="w-[40%] px-4">
              <div className="flex flex-col gap-y-0">
                {[
                  { name: "Photo Gallery", path: "/media" },
                  { name: "Video Gallery", path: "/media" },
                  { name: "Press Coverage", path: "/media" },
                  { name: "Media Toolkit", path: "/media" }
                ].map((link, index) => (
                  <Link key={index} to={link.path} onClick={() => setActiveDropdown(null)} className="text-[#004A55] font-semibold text-[15.5px] hover:text-[#00B074] transition-colors py-4 border-b border-gray-200 w-2/3">
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Column (Featured) */}
            <div className="w-[30%] pl-8 border-l border-gray-200 flex flex-col justify-center">
              <div className="bg-gray-100 rounded-xl overflow-hidden mb-5 h-[160px] relative group cursor-pointer">
                <img src="https://images.unsplash.com/photo-1519999482648-25049ddd37b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Documentary" className="w-full h-full object-cover object-top" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition-colors">
                  <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-[#00B074] ml-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"></path></svg>
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#004A55] mb-2 font-serif">Featured Video</h3>
              <p className="text-[#4A646C] text-[14px] leading-relaxed font-medium">
                Watch our latest mini-documentary on urban slum transformation.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Modal (Full Screen Card) */}
      <div 
        className={`lg:hidden fixed inset-0 z-[100] bg-[#FAF9F6] transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"}`}
      >
        <div className="flex flex-col h-full bg-[#FAF9F6]">
          {/* Modal Header */}
          <div className="flex justify-between items-center h-20 px-4 sm:px-6">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="flex-shrink-0 flex items-center cursor-pointer">
              <img className="h-12 w-auto object-contain" src={logo} alt="NGO Logo" />
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="bg-[#004A55] text-white p-2 rounded-lg hover:bg-[#00B074] transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* White Card Container */}
          <div className="bg-white rounded-[32px] mx-2 mt-2 px-6 pt-6 pb-8 flex flex-col shadow-lg overflow-y-auto mb-4">
            
            {/* Search Bar */}
            <div className="relative mb-6 border-b border-gray-200 pb-2">
              <input 
                type="text" 
                placeholder="Search here" 
                className="w-full bg-transparent border-none outline-none text-[#004A55] placeholder-[#004A55]/60 font-medium text-[15px] pr-8" 
              />
              <svg className="w-5 h-5 text-[#004A55]/60 absolute right-0 top-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Nav Links (Accordion) */}
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <div key={link.name} className="border-b border-gray-100 pb-2">
                  {link.hasDropdown ? (
                    <button
                      onClick={() => setActiveMobileDropdown(activeMobileDropdown === link.name ? null : link.name)}
                      className="w-full text-[#004A55] font-semibold text-[16px] flex justify-between items-center py-2"
                    >
                      {link.name}
                      <svg className={`w-5 h-5 text-[#004A55]/60 transition-transform ${activeMobileDropdown === link.name ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  ) : (
                    <Link
                      to={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="w-full text-[#004A55] font-semibold text-[16px] flex justify-between items-center py-2"
                    >
                      {link.name}
                    </Link>
                  )}
                  
                  {link.hasDropdown && activeMobileDropdown === link.name && mobileMenuData[link.name] && (
                    <div className="flex flex-col space-y-3 pt-2 pb-3 px-2">
                      {mobileMenuData[link.name].map((subLink, idx) => (
                        <Link
                          key={idx}
                          to={subLink.path}
                          onClick={() => {
                            setIsMobileMenuOpen(false);
                            setActiveMobileDropdown(null);
                          }}
                          className="text-[#004A55] text-[14px] font-medium opacity-80 hover:opacity-100 transition-opacity"
                        >
                          {subLink.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Bottom Section */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              <div className="flex justify-between items-center">
                <button className="bg-[#004A55] text-white text-[11px] font-bold tracking-wider uppercase px-5 py-2.5 rounded-full hover:bg-[#00B074] transition-colors">
                  Subscribe
                </button>
                <div className="flex gap-2">
                  {/* Social Icons */}
                  <a href="#" className="w-7 h-7 rounded-full bg-[#004A55] flex items-center justify-center text-white hover:bg-[#00B074]">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path></svg>
                  </a>
                  <a href="#" className="w-7 h-7 rounded-full bg-[#004A55] flex items-center justify-center text-white hover:bg-[#00B074]">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path></svg>
                  </a>
                  <a href="#" className="w-7 h-7 rounded-full bg-[#004A55] flex items-center justify-center text-white hover:bg-[#00B074]">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path><circle cx="4" cy="4" r="2"></circle></svg>
                  </a>
                  <a href="#" className="w-7 h-7 rounded-full bg-[#004A55] flex items-center justify-center text-white hover:bg-[#00B074]">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                  </a>
                  <a href="#" className="w-7 h-7 rounded-full bg-[#004A55] flex items-center justify-center text-white hover:bg-[#00B074]">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29.01 29.01 0 001 11.75a29.01 29.01 0 00.46 5.33 2.78 2.78 0 001.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29.01 29.01 0 00.46-5.33 29.01 29.01 0 00-.46-5.33zM9.75 15.02V8.48L15.5 11.75l-5.75 3.27z"></path></svg>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
