import Image from 'next/image';
import React from 'react';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto mt-[64px] sm:mt-[96px] px-4 sm:px-6 lg:px-8 flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-20">
      <div className="w-full lg:w-[607px] flex flex-col">
        <span className="flex items-center gap-3 sm:gap-6">
          <div className="w-[60px] sm:w-[72px] bg-[#1D2130] h-[2px]"></div>
          <h2 className="text-[#1D2130] font-bold text-[14px] sm:text-[16px] leading-[100%] tracking-[2px] uppercase">
            Know About us
          </h2>
        </span>

        <h2 className="text-[#1D2130] mt-6 sm:mt-8 font-bold text-[28px] sm:text-[36px] md:text-[48px] leading-[120%] tracking-[0px]">
          We help nature smile and survive everywhere
        </h2>

        <p className="text-[#525560] mt-6 sm:mt-8 font-normal text-[14px] sm:text-[16px] leading-[160%] tracking-[0px]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.
          <br/><br/>
          Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.
        </p>

        <button className="w-[140px] sm:w-[146px] h-[44px] sm:h-[51px] rounded-[4px] bg-[#70C174] mt-6 sm:mt-12 text-white font-medium hover:bg-green-600 transition-colors">
          Learn more
        </button>
      </div>
      <div className="w-full sm:w-[480px] flex justify-center lg:justify-end">
        <Image 
          src={'/Video.png'} 
          width={480} 
          height={578} 
          alt="About Image"
          className="w-full h-auto object-cover"
        />
      </div>

    </div>
  );
}
