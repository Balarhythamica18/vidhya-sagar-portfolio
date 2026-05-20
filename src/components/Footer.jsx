import React from "react";
import photo from '../assets/photo.svg'
import icon from '../assets/icon.png';

export default function Footer() {
  return (
    <footer className="w-[1440px] h-[600px] bg-[#0A0A0A] relative text-white">
      {/* Inner container */}
      <div className="w-[1200px] h-[406px] absolute top-[162px] left-[120px]">
        {/* Top section */}
        <div className="w-[1200px] h-[245.61px] flex justify-between relative">
          {/* Left side */}
          <div className="w-[560px] h-[245.61px] relative">
            {/* Image */}
            <img
              src={photo}
              alt="logo"
                className="w-[60px] h-[60px] object-cover rounded-[12px]"
            />

            {/* Text block under image */}
            <div className="absolute top-[80px] w-[560px] h-[85.61px]">
              <h2 className="text-[24px] font-Geist leading-[28.8px] tracking-[-0.80px] font-medium text-white">
                Ready to create with purpose?
              </h2>
            </div>

            <div className="absolute top-[118px] w-[467.87px] h-[46.41px]">
              <p className="text-[18px] font-regular font-Geist leading-[23.4px] tracking-[-0.60px] text-[#999999]">
                If you’re looking for a design partner who listens, understands, and crafts with intention, let’s start the conversation
              </p>
            </div>

            {/* Buttons */}
            <div className="absolute  top-[197.61px] flex gap-4">
<button className="w-[120px] h-[48px] flex items-center justify-center gap-2 font-geist bg-white text-black rounded-[14px]">
  <img src={icon} alt="Icon" className="w-[20px] h-[20px]" />
  <span>Let's talk</span>
</button>
              <button className="w-[120px] h-[48px] font-Geist border border-white text-white rounded-[14px]">
                Email Me
              </button>
            </div>
          </div>

          {/* Right side placeholder */}
         <div className="w-[205px] h-[245.61px] flex justify-between">
  
  {/* LEFT LINKS */}
  <div className="w-[55px] h-[131.19px] flex flex-col gap-[12px] font-geist text-[16px] leading-[20.8px] tracking-[-0.64px] text-white">
    <a href="#">Home</a>
    <a href="#">Projects</a>
    <a href="#">Blog</a>
    <a href="#">About</a>
  </div>

  {/* RIGHT SOCIAL */}
  <div className="w-[68px] h-[131px] flex flex-col gap-[12px] font-geist text-[16px] leading-[20.8px] tracking-[-0.64px] text-white">
    <a href="#">X/Twitter</a>
    <a href="#">Instagram</a>
    <a href="#">LinkedIn</a>
  </div>

</div>
        </div>

        {/* Bottom section placeholder */}
        <div className="mt-25 text-gray-500">
         © 2026 All right reserved
        </div>
      </div>
    </footer>
  );
}
