import React from 'react';
import HeroSlider from '../components/HeroSlider';
import FocusAreas from '../components/FocusAreas';
import FounderMessage from '../components/FounderMessage';
import WhatsNew from '../components/WhatsNew';
import VisionAndImpact from '../components/VisionAndImpact';
import WhereWeWork from '../components/WhereWeWork';
import WhatWeDo from '../components/WhatWeDo';
import PublicationsSlider from '../components/PublicationsSlider';
import Newsletter from '../components/Newsletter';

const Home = () => {
  return (
    <>
      <FocusAreas />
      <HeroSlider />
      <FounderMessage />
      <WhatsNew />
      <VisionAndImpact />
      <WhereWeWork />
      <WhatWeDo />
      <PublicationsSlider />
      <Newsletter />
    </>
  );
};

export default Home;
