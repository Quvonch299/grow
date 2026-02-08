'use client'
import React, { useState } from 'react';
import VolunteerModal from '../modal';

export default function Envirement() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative pb-[64px] sm:pb-[92px] mt-[64px] sm:mt-[96px] rounded-[12px] overflow-hidden bg-[url(/sec4.png)] bg-no-repeat bg-center bg-cover max-w-7xl mx-auto">
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative z-10 flex flex-col items-center px-4">

        <h2 className="pt-[60px] sm:pt-[93px] font-bold text-[28px] sm:text-[36px] md:text-[48px] leading-[1.2] tracking-normal text-center text-white">
          You can contribute to make <br /> the environment greener!
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-[32px] mt-[24px] sm:mt-[32px]">
          <button
            onClick={() => setOpen(true)}
            className="w-[170px] sm:w-[200px] h-[40px] sm:h-[51px] text-[14px] sm:text-[16px] bg-[#70C174] rounded-[4px] text-white font-medium hover:bg-green-600 transition-colors">
            Join as a volunteer
          </button>
          <button className="w-full sm:w-[116px] h-[44px] sm:h-[51px] bg-white rounded-[4px] font-medium hover:bg-gray-200 transition-colors">
            Donate
          </button>
        </div>

      </div>
      {
        <VolunteerModal open={open} onClose={() => setOpen(false)} />

      }
    </div>
  );
}
