import React from 'react';
import SimpleCard from '../ui/cart';

export default function Project() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <span className="flex items-center gap-3 sm:gap-[24px] mt-[64px] sm:mt-[96px]">
        <div className="w-[60px] sm:w-[72px] bg-[#1D2130] h-[2px]"></div>
        <h2 className="text-[#1D2130] font-bold text-[14px] sm:text-[16px] leading-[100%] tracking-[2px] uppercase">
          Projects we have done
        </h2>
      </span>

      <h2 className="text-[#1D2130] mt-6 sm:mt-[32px] font-bold text-[28px] sm:text-[36px] md:text-[48px] leading-[120%] tracking-[0px]">
        We are Creating sustainable<br/> society, for everyone and<br/> forever.
      </h2>
      <div className="flex flex-col sm:flex-row  justify-center gap-6 sm:gap-6 md:gap-8 mt-[40px] sm:mt-[65px]">

        <SimpleCard 
          title={'Mission 40K: Tree plantation'} 
          description={'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.'} 
          buttonText={'See more'} 
          imageUrl={'/sec1.png'} 
        />

        <SimpleCard 
          title={'Weekly cleanliness program in city'} 
          description={'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.'} 
          buttonText={'See more'} 
          imageUrl={'/sec2.png'} 
        />

        <SimpleCard 
          title={'Wildlife safety program 2021'} 
          description={'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.'} 
          buttonText={'See more'} 
          imageUrl={'/sec3.png'} 
        />

      </div>
    </div>
  );
}
