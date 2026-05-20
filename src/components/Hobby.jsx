import React from "react";
import hobby from '../assets/hobby.png';

const Hobby = () => {
  return (
<section className="w-full max-w-[1440px] mt-[157px] mx-auto h-[564px] mb-40 flex items-center justify-center">      
      <div className="w-[825px] flex flex-col items-center gap-6">

        {/* HOBBY label */}
        <div className="w-full flex justify-center">
          <span className="text-[#515F6B]  font-['IBM_Plex_Mono'] text-[12px] leading-[20px] uppercase px-4 py-1">
            Hobby
          </span>
        </div>

        {/* Title box */}
        <h2 className="text-center font-['Lato'] text-[36px] leading-[44px] text-[#2E2E2E]">
          Learning - Exploring - Creating
        </h2>

        {/* Description */}
        <p className="text-center font-['Lato'] text-[16px] leading-[24px] text-[#6A6A6A]">
          I continuously explore new tools, visual trends, and creative workflows
          to evolve my design perspective. From AI-generated imagery to 3D experiments,
          I enjoy building ideas beyond the boundaries of UI screens.
        </p>

         <div className="flex justify-center gap-[40px]  w-[1440px]">

        {/* Card 1 */}
        <div className="w-[320px] h-[372px] bg-[#F5F5F5] rounded-2xl flex justify-center items-start pt-4">
  
  {/* Inner container */}
  <div className="w-[294px] h-[336px] flex flex-col gap-3">

    {/* Image */}
    <img
      src={hobby}
      alt="AI Artwork"
      className="w-[294px] h-[257px] rounded-[20px] object-cover"
    />

    {/* Text container */}
    <div className="w-[294px] h-[67px] flex flex-col gap-1">

      {/* Title */}
      <h3 className="font-['Lato'] font-regular text-[18px] leading-[27px] text-[#253746]">
        AI Artwork
      </h3>

      {/* Description */}
      <p className="font-['Lato'] font-regular text-[12px] leading-[18px] text-[#515F6B]">
        A series of cruelty-free fashion clothes made out of seaweed material
      </p>

    </div>

  </div>
</div>

        <div className="w-[320px] h-[372px] bg-[#F5F5F5] rounded-2xl flex justify-center items-start pt-4">
  
  {/* Inner container */}
  <div className="w-[294px] h-[336px] flex flex-col gap-3">

    {/* Image */}
    <img
      src={hobby}
      alt="AI Artwork"
      className="w-[294px] h-[257px] rounded-[20px] object-cover"
    />

    {/* Text container */}
    <div className="w-[294px] h-[67px] flex flex-col gap-1">

      {/* Title */}
      <h3 className="font-['Lato'] text-[18px] leading-[27px] text-[#253746]">
        AI Artwork
      </h3>

      {/* Description */}
      <p className="font-['Lato'] text-[12px] leading-[18px] text-[#515F6B]">
        A series of cruelty-free fashion clothes made out of seaweed material
      </p>

    </div>

  </div>
</div>
        {/* Card 3 */}
        <div className="w-[320px] h-[372px] bg-[#F5F5F5] rounded-2xl flex justify-center items-start pt-4">
  
  {/* Inner container */}
  <div className="w-[294px] h-[336px] flex flex-col gap-3">

    {/* Image */}
    <img
      src={hobby}
      alt="AI Artwork"
      className="w-[294px] h-[257px] rounded-[20px] object-cover"
    />

    {/* Text container */}
    <div className="w-[294px] h-[67px] flex flex-col gap-1">

      {/* Title */}
      <h3 className="font-['Lato'] text-[18px] leading-[27px] text-[#253746]">
        AI Artwork
      </h3>

      {/* Description */}
      <p className="font-['Lato'] text-[12px] leading-[18px] text-[#515F6B]">
        A series of cruelty-free fashion clothes made out of seaweed material
      </p>

    </div>

  </div>
</div>

        {/* Card 4 */}
        <div className="w-[320px] h-[372px] bg-[#F5F5F5] rounded-2xl flex justify-center items-start pt-4">
  
  {/* Inner container */}
  <div className="w-[294px] h-[336px] flex flex-col gap-3">

    {/* Image */}
    <img
      src={hobby}
      alt="AI Artwork"
      className="w-[294px] h-[257px] rounded-[20px] object-cover"
    />

    {/* Text container */}
    <div className="w-[294px] h-[67px] flex flex-col gap-1">

      {/* Title */}
      <h3 className="font-['Lato'] text-[18px] leading-[27px] text-[#253746]">
        AI Artwork
      </h3>

      {/* Description */}
      <p className="font-['Lato'] text-[12px] leading-[18px] text-[#515F6B]">
        A series of cruelty-free fashion clothes made out of seaweed material
      </p>

    </div>

  </div>
</div>
</div>
      </div>
    </section>
  );
};

export default Hobby;