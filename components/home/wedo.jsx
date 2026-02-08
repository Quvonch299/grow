import Image from 'next/image';
import React from 'react';

export default function WeDo() {
  return (
    <div className="bg-[#EFF7F2] pb-[64px] sm:pb-[96px]">

      <div className="max-w-7xl mx-auto mt-[64px] sm:mt-[96px] px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row pt-[80px] sm:pt-[147px] justify-between items-start lg:items-center gap-10 lg:gap-20">
        <div className="w-full lg:w-[607px] flex flex-col">

          <span className="flex items-center gap-3 sm:gap-[24px]">
            <div className="w-[60px] sm:w-[72px] bg-[#1D2130] h-[2px]"></div>
            <h2 className="text-[#1D2130] font-bold text-[14px] sm:text-[16px] leading-[100%] tracking-[2px] uppercase">
              What we do
            </h2>
          </span>

          <h2 className="text-[#1D2130] mt-6 sm:mt-[32px] font-bold text-[28px] sm:text-[36px] md:text-[48px] leading-[120%] tracking-[0px]">
            We care for earth, care for the coming birth
          </h2>

          <p className="text-[#525560] mt-6 sm:mt-[32px] font-normal text-[14px] sm:text-[16px] leading-[160%] tracking-[0px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-[24px] mt-6 sm:mt-[32px]">
            <div className="hidden sm:block h-[441px] w-[2px] bg-[#E5E5E5]"></div>
            <div className="flex-1 flex flex-col gap-6 sm:gap-[32px]">

              {Array(4).fill(0).map((_, index) => (
                <div key={index} className="flex items-start gap-3 sm:gap-[24px]">
                  <Image src={'/icon/icon.svg'} width={28} height={28} alt='icon' />
                  <span>
                    <h2 className="font-bold text-[20px] sm:text-[24px] leading-[100%] tracking-[0px]">
                      Build Healthy Cities
                    </h2>
                    <p className="w-full sm:w-[384px] font-normal text-[14px] sm:text-[16px] leading-[160%] tracking-[0px] text-[#525560]">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.
                    </p>
                  </span>
                </div>
              ))}

            </div>

          </div>

        </div>
        <div className="w-full sm:w-[480px] flex justify-center lg:justify-end">
          <Image src={'/dogandperson.png'} width={480} height={578} alt='Dog and Person' className="w-full h-auto object-cover"/>
        </div>

      </div>
    </div>
  );
}
