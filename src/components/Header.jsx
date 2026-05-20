import React from 'react'
import logo from '../assets/logo.svg'

const Header = () => {
  return (
    <div>
<header className="fixed top-0 left-0 w-full h-[96px] bg-white z-50 flex items-center">    {/* 1440 View Container */}
  <div className="w-[1200px] h-[72px]  mx-auto flex items-center justify-between pt-[16px]">
    
    {/* Left Side - Logo */}
    <div className="w-[34px] h-[48px] pt-[16px] flex items-center">
      <img
        src={logo}
        alt="Logo"
        className="w-[34px] h-[48px] object-contain"
      />
    </div>

    {/* Right Side - Menu */}
    <div className="w-[1166px] h-[72px] pt-[16px] flex justify-end items-center">
      
      {/* Menu Wrapper */}
      <div className="w-[457px] h-[56px] px-[12px] py-[8px] gap-[16px] rounded-[100px] flex items-center">
        
        {/* Active Menu */}
        <div className="w-[457px] h-[56px] px-[12px] py-[8px] rounded-[100px] flex items-center justify-between">
  
  {/* Home */}
  <button className="w-[75px] h-[40px] px-[16px] py-[8px] rounded-[100px] bg-[#4A4A4A] flex items-center justify-center transition-all duration-300">
    <span className="font-['Lato'] font-normal text-[16px] leading-[24px] text-white">
      Home
    </span>
  </button>

  {/* About Me */}
  <button className="h-[40px] px-[16px] py-[8px] rounded-[100px] flex items-center justify-center hover:bg-[#4A4A4A] transition-all duration-300 group">
    <span className="font-['Lato'] font-normal text-[16px] leading-[24px] text-[#2E2E2E] group-hover:text-white">
      About Me
    </span>
  </button>

  {/* Case Studies */}
  <button className="h-[40px] px-[16px] py-[8px] rounded-[100px] flex items-center justify-center hover:bg-[#4A4A4A] transition-all duration-300 group">
    <span className="font-['Lato'] font-normal text-[16px] leading-[24px] text-[#2E2E2E] group-hover:text-white">
      Case Studies
    </span>
  </button>

  {/* Contact */}
  <button className="h-[40px] px-[16px] py-[8px] rounded-[100px] flex items-center justify-center hover:bg-[#4A4A4A] transition-all duration-300 group">
    <span className="font-['Lato'] font-normal text-[16px] leading-[24px] text-[#2E2E2E] group-hover:text-white">
      Contact
    </span>
  </button>

</div>
      </div>
    </div>
  </div>
</header>
    </div>
  )
}

export default Header
