import React from 'react';

const WhatWeDoPage = () => {
  const initiatives = [
    {
      title: "Rural Transformation",
      desc: "Our rural transformation initiatives aim to make villages self-reliant by improving infrastructure, promoting modern agricultural practices, and fostering community leadership. We provide training to farmers on organic farming, set up solar-powered irrigation systems, and build community centers that serve as hubs for adult education and local governance.",
      image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Health & Nutrition",
      desc: "Healthcare is a fundamental human right. We operate mobile medical vans that reach remote areas, organize weekly free health check-up camps, and run specialized nutrition programs for pregnant women and malnourished children. Over the last year alone, we have screened over 50,000 individuals for preventable diseases.",
      image: "https://images.unsplash.com/photo-1584515933487-779824d29309?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Quality Education",
      desc: "Education is the key to breaking the cycle of poverty. We have adopted 20 government schools where we provide digital classrooms, updated libraries, and regular teacher training workshops. For children who cannot attend formal schools, we run 'Pathshala' - evening classes that help them catch up and integrate into the mainstream education system.",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Women Empowerment",
      desc: "When you empower a woman, you empower a whole family. Our 'Shakti' initiative provides vocational training in tailoring, handicrafts, and computer literacy. We also facilitate the formation of Self-Help Groups (SHGs) and provide micro-loans to help women start their own small businesses, fostering financial independence.",
      image: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="pt-20 pb-20 bg-[#FAF9F6]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#004A55] mb-6">
            Detailed Initiatives
          </h1>
          <p className="text-[#4A646C] text-lg max-w-3xl mx-auto">
            At Maa Kalawati Seva Sansthan, we believe in a holistic approach to community development. Our programs are designed to address the root causes of poverty and inequality through sustainable, community-driven solutions.
          </p>
        </div>

        <div className="space-y-16">
          {initiatives.map((item, index) => (
            <div key={index} className={`flex flex-col md:flex-row gap-10 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="w-full md:w-1/2">
                <img src={item.image} alt={item.title} className="w-full h-[400px] object-cover rounded-[32px] shadow-sm" />
              </div>
              <div className="w-full md:w-1/2 flex flex-col space-y-4">
                <h2 className="text-3xl font-bold text-[#004A55] font-serif">{item.title}</h2>
                <div className="w-16 h-1 bg-[#00B074] rounded-full mb-2"></div>
                <p className="text-[#4A646C] text-lg leading-relaxed">
                  {item.desc}
                </p>
                <div className="pt-4">
                  <button className="text-[#004A55] font-bold tracking-widest uppercase hover:text-[#00B074] flex items-center transition-colors">
                    Read Impact Stories <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default WhatWeDoPage;
