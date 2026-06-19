import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Chairperson from './pages/Chairperson';
import ImpactReach from './pages/ImpactReach';
import OurStory from './pages/OurStory';
import AnnualReport from './pages/AnnualReport';
import WhatWeDoPage from './pages/WhatWeDoPage';
import Awards from './pages/Awards';

// New Initiative Pages
import RuralTransformation from './pages/RuralTransformation';
import Education from './pages/Education';
import Health from './pages/Health';
import Sports from './pages/Sports';
import DisasterManagement from './pages/DisasterManagement';
import WomenEmpowerment from './pages/WomenEmpowerment';
import ArtCulture from './pages/ArtCulture';
import UrbanRenewal from './pages/UrbanRenewal';
import Environment from './pages/Environment';
import Volunteering from './pages/Volunteering';
import Careers from './pages/Careers';
import Media from './pages/Media';
import Contact from './pages/Contact';

// New Generic Pages
import CautionNotice from './pages/CautionNotice';
import Scholarships from './pages/Scholarships';
import YouthSports from './pages/YouthSports';
import Hospital from './pages/Hospital';
import SkillingAcademy from './pages/SkillingAcademy';
import Vantara from './pages/Vantara';
import TermsConditions from './pages/TermsConditions';
import PrivacyPolicy from './pages/PrivacyPolicy';

// Insights Pages
import Insights from './pages/Insights';
import SuccessStories from './pages/SuccessStories';
import NewsUpdates from './pages/NewsUpdates';
import Publications from './pages/Publications';
import PressReleases from './pages/PressReleases';
import Blogs from './pages/Blogs';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          
          {/* About Us Routes */}
          <Route path="about/chairperson" element={<Chairperson />} />
          <Route path="about/impact" element={<ImpactReach />} />
          <Route path="about/story" element={<OurStory />} />
          <Route path="about/annual-report" element={<AnnualReport />} />
          <Route path="about/what-we-do" element={<WhatWeDoPage />} />
          <Route path="about/awards" element={<Awards />} />
          
          {/* What We Do Routes */}
          <Route path="what-we-do/rural-transformation" element={<RuralTransformation />} />
          <Route path="what-we-do/education" element={<Education />} />
          <Route path="what-we-do/health" element={<Health />} />
          <Route path="what-we-do/sports" element={<Sports />} />
          <Route path="what-we-do/disaster-management" element={<DisasterManagement />} />
          <Route path="what-we-do/women-empowerment" element={<WomenEmpowerment />} />
          <Route path="what-we-do/art-culture" element={<ArtCulture />} />
          <Route path="what-we-do/urban-renewal" element={<UrbanRenewal />} />
          <Route path="what-we-do/environment" element={<Environment />} />
          <Route path="what-we-do/volunteering" element={<Volunteering />} />

          {/* Insights Route */}
          <Route path="insights" element={<Insights />} />
          <Route path="insights/success-stories" element={<SuccessStories />} />
          <Route path="insights/news-updates" element={<NewsUpdates />} />
          <Route path="insights/publications" element={<Publications />} />
          <Route path="insights/press-releases" element={<PressReleases />} />
          <Route path="insights/blogs" element={<Blogs />} />

          {/* Careers Route */}
          <Route path="careers" element={<Careers />} />

          {/* Media Route */}
          <Route path="media" element={<Media />} />

          {/* Contact Route */}
          <Route path="contact" element={<Contact />} />

          {/* New Generic Routes */}
          <Route path="caution-notice" element={<CautionNotice />} />
          <Route path="quick-links/scholarships" element={<Scholarships />} />
          <Route path="quick-links/youth-sports" element={<YouthSports />} />
          <Route path="quick-links/hospital" element={<Hospital />} />
          <Route path="quick-links/skilling-academy" element={<SkillingAcademy />} />
          <Route path="quick-links/vantara" element={<Vantara />} />
          <Route path="terms-conditions" element={<TermsConditions />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
