import React from 'react'
import photo from '../assets/photo.svg'
import image1 from '../assets/img1.png'
import image2 from '../assets/img2.png'
import image3 from '../assets/img3.png'
import image4 from '../assets/img4.png'     
import image5 from '../assets/img5.png'
import image6 from '../assets/img6.png'


const Hero = () => {
  // LOGOS
  const logos = [
    {
      src: image1,
      containerWidth: '240px',
      imageWidth: '200px',
      imageHeight: '73px',
    },

    {
      src: image2,
      containerWidth: '220px',
      imageWidth: '160px',
      imageHeight: '80px',
    },

    {
      src: image3,
      containerWidth: '220px',
      imageWidth: '160px',
      imageHeight: '80px',
    },

    {
      src: image4 ,
      containerWidth: '220px',
      imageWidth: '160px',
      imageHeight: '80px',
    },

    {
      src: image5,
      containerWidth: '240px',
      imageWidth: '200px',
      imageHeight: '80px',
    },

    {
      src: image6,
      containerWidth: '220px',
      imageWidth: '160px',
      imageHeight: '80px',
    },
  ]

  return (
    <div>

      {/* HERO SECTION */}
      <section className="w-[1200px] mt-[186px] h-[192px] flex justify-between pb-[60px]">

        {/* Left Side */}
        <div className="w-[618px] flex flex-col gap-[1px]">

          {/* Heading */}
          <h1
            className="
              w-[618px]
              h-[60px]
              text-[52px]
              leading-[60px]
              font-normal
              text-[#2E2E2E]
            "
            style={{
              fontFamily: 'Plus Jakarta Sans',
            }}
          >
            Hi there! I’m Vidhya sakar.
          </h1>

          {/* Description */}
          <p
            className="
              w-[618px]
              h-[56px]
              text-[20px]
              leading-[28px]
              font-normal
              text-[#6A6A6A]
              mt-4
            "
            style={{
              fontFamily: 'Plus Jakarta Sans',
            }}
          >
            I’m a UX UI Designer with 4+ years of experience, in weaving
            technology and human behavior into stunning digital experiences.
          </p>
        </div>

        {/* Right Side */}
        <div className="w-[200px] h-[132px] flex flex-col items-end justify-between">

          {/* Location */}
          <div className="flex flex-col items-end">

            <p
              className="
                w-[180px]
                h-[20px]
                text-[12px]
                leading-[20px]
                uppercase
                text-[#6A6A6A]
                text-right
              "
              style={{
                fontFamily: 'IBM Plex Mono',
              }}
            >
              Current location: Chennai
            </p>

            {/* Local Time */}
            <div className="flex items-center gap-2 mt-1">

              <span
                className="
                  text-[12px]
                  leading-[20px]
                  uppercase
                  text-[#6A6A6A]
                "
                style={{
                  fontFamily: 'IBM Plex Mono',
                }}
              >
                Local time:
              </span>

              <span
                className="
                  text-[12px]
                  leading-[20px]
                  uppercase
                  text-[#6A6A6A]
                "
                style={{
                  fontFamily: 'IBM Plex Mono',
                }}
              >
                {new Date().toLocaleTimeString('en-IN', {
                  timeZone: 'Asia/Kolkata',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>

            </div>
          </div>

          {/* Button */}
          <button
            className="
              w-[120px]
              h-[40px]
              rounded-[100px]
              px-[16px]
              py-[8px]
              flex
              items-center
              justify-center
              border
              border-[#D9D9D9]
              hover:bg-black
              hover:text-white
              transition-all
              duration-300
            "
          >
            <span
              className="
                text-[16px]
                leading-[24px]
                font-normal
              "
              style={{
                fontFamily: 'Lato',
              }}
            >
              Learn more
            </span>
          </button>

        </div>
      </section>


      {/* HERO IMAGE */}
      <img
        src={photo}
        alt="Profile Photo"
        className="w-[1200px] h-[620px] object-cover rounded-[24px]"
      />


   

{/* SCROLL LOGOS SECTION */}
<section className="w-[1200px] overflow-hidden mt-[60px]">

  <div className="marquee-wrapper">

    <div className="marquee-track">

      {/* FIRST SET */}
      {logos.map((logo, index) => (
        <div
          key={`first-${index}`}
          className="logo-item"
          style={{
            width: '200px',
            height: '80px',
          }}
        >
          <img
            src={logo.src}
            alt={`logo-${index}`}
            draggable="false"
            style={{
              width: '200px',
              height: logo.imageHeight,
            }}
            className="object-contain"
          />
        </div>
      ))}

      {/* DUPLICATE SET */}
      {logos.map((logo, index) => (
        <div
          key={`second-${index}`}
          className="logo-item"
          style={{
            width: '200px',
            height: '80px',
          }}
        >
          <img
            src={logo.src}
            alt={`logo-copy-${index}`}
            draggable="false"
            style={{
              width: '200px',
              height: '80px',
            }}
            className="object-contain"
          />
        </div>
      ))}

    </div>

  </div>
</section>


{/* ANIMATION */}
<style>
  {`
    .marquee-wrapper {
      width: 100%;
      overflow: hidden;
      position: relative;
    }

    .marquee-track {
      display: flex;
      width: max-content;
      gap: 48px;
      animation: scroll 18s linear infinite;
    }

    .logo-item {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .logo-item img {
      display: block;
      object-fit: contain;

      /* Smooth rendering */
      backface-visibility: hidden;
      transform: translateZ(0);
    }

    @keyframes scroll {
      from {
        transform: translateX(0);
      }
      to {
        transform: translateX(-50%);
      }
    }

    /* Optional: pause on hover */
    .marquee-wrapper:hover .marquee-track {
      animation-play-state: paused;
    }
  `}
</style>
</div>
  )
}

export default Hero