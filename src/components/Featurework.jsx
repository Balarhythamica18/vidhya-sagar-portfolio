import React from "react";

import feature1 from "../assets/feature.png";
import feature2 from "../assets/feature.png";
import feature3 from "../assets/feature.png";
import feature4 from "../assets/feature.png";

const Featurework = () => {
  const cards = [
    {
      id: 1,
      image: feature1,
      title: "Axis Mutual Fund",
      tags: "web • design • development • 3d",
    },
    {
      id: 2,
      image: feature2,
      title: "Axis Mutual Fund",
      tags: "web • design • development • 3d",
    },
    {
      id: 3,
      image: feature3,
      title: "Axis Mutual Fund",
      tags: "web • design • development • 3d",
    },
    {
      id: 4,
      image: feature4,
      title: "Axis Mutual Fund",
      tags: "web • design • development • 3d",
    },
  ];

  return (
    <section className="mt-[135px] flex w-full justify-center bg-white">
      <div className="flex w-[1200px] flex-col font-['Lato'] text-[16px] font-normal leading-[24px]">
        
        {/* Heading */}
        <div className="h-[56px] w-[335px]">
          <h2 className="font-['Plus_Jakarta_Sans'] text-[48px] font-normal leading-[56px] text-[#2E2E2E]">
            Featured Work
          </h2>
        </div>

        {/* Cards */}
        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8">
          {cards.map((card) => (
            <WorkCard key={card.id} card={card} />
          ))}
        </div>

         <div className="mt-20 flex h-[40px] w-[1200px] items-center justify-center">
          
          {/* Button */}
         <button className="flex h-[40px] w-[203.59px] items-center justify-center gap-2 rounded-[102px] bg-[#4A4A4A] px-4 py-2 shadow-[0px_2px_4px_0px_#0000000A,0px_6px_10px_0px_#0000000A]">
  
  {/* Dot */}
  <div className="h-[9.59px] w-[9.59px] rounded-full bg-white shrink-0"></div>

  {/* Text */}
  <span className="font-['Inter'] text-[14px] font-normal uppercase leading-[24px] tracking-[0.01em] text-white">
    See all projects
  </span>

</button>
        </div>
      </div>
    </section>
  );
};

function WorkCard({ card }) {
  return (
    <div className="flex h-[551.98px] w-[588px] flex-col gap-4">
      
      {/* Image */}
      <div className="h-[480px] w-[588px] overflow-hidden rounded-[24px] bg-gray-200">
        <img
          src={card.image}
          alt={card.title}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex w-[588px] flex-col gap-1">
        
        {/* Title + Arrow */}
        <div className="flex items-center justify-between">
          <h3 className="font-['Plus_Jakarta_Sans'] text-[24px] font-normal leading-[28.8px] text-[#2E2E2E]">
            {card.title}
          </h3>

          {/* Arrow */}
          <div className="flex h-10 w-10 items-center justify-center rounded-full">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#2E2E2E"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17L17 7" />
              <path d="M7 7H17V17" />
            </svg>
          </div>
        </div>

        {/* Tags */}
        <p className="font-['Plus_Jakarta_Sans'] text-[16px] font-medium leading-[19.2px] text-[#6A6A6A]">
          {card.tags}
        </p>
      </div>
    </div>
  );
}

export default Featurework;