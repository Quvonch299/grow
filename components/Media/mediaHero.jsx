import Image from 'next/image';
import React from 'react';

export default function MediaHero() {
    return (
        <div className='bg-[#EFF7F2]'>

            <div className=" max-w-7xl mx-auto pt-[64px] sm:pt-[96px] px-4 sm:px-6 lg:px-8 pb-[120px] flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-20">
                <div className="w-full lg:w-[607px] flex flex-col">
                    <span className="flex items-center gap-3 sm:gap-6">
                        <div className="w-[60px] sm:w-[72px] bg-[#1D2130] h-[2px]"></div>
                        <h2 className="text-[#1D2130] font-bold text-[14px] sm:text-[16px] leading-[100%] tracking-[2px] uppercase">
                            Top news                        </h2>
                    </span>

                    <h2 className="text-[#1D2130] mt-6 sm:mt-8 font-bold text-[28px] sm:text-[36px] md:text-[48px] leading-[120%] tracking-[0px]">
                        Our goal is to make water available for everyone                    </h2>

                    <p className="text-[#525560] mt-6 sm:mt-8 font-normal text-[14px] sm:text-[16px] leading-[160%] tracking-[0px]">
                        Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.
                    </p>

                    <button className="w-[140px] sm:w-[146px] h-[44px] sm:h-[51px] rounded-[4px] bg-[#70C174] mt-6 sm:mt-12 text-white font-medium hover:bg-green-600 transition-colors">
                        Learn more
                    </button>
                </div>
                <div className="w-full grid-cols-1 grid gap-6 sm:w-[592px] bg-[#FFF] p-6 rounded-2xl  ">
                    <div className='flex gap-[24px]'>
                        <Image src={'/sec13.png'} width={192} height={160} alt='a' />
                        <span className='flex flex-col gap-2'>
                            <h2 className='text-[20px] text-[#1D2130]'>Don’t destroy greenery and don’t spoil scenery.</h2>
                            <p className='text-[#525560] text-[16px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim</p>
                        </span>
                    </div>
                    <div className='flex gap-[24px]'>
                        <Image src={'/sec13.png'} width={192} height={160} alt='a' />
                        <span className='flex flex-col gap-2'>
                            <h2 className='text-[20px] text-[#1D2130]'>Don’t destroy greenery and don’t spoil scenery.</h2>
                            <p className='text-[#525560] text-[16px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim</p>
                        </span>
                    </div>
                    <div className='flex gap-[24px]'>
                        <Image src={'/sec13.png'} width={192} height={160} alt='a' />
                        <span className='flex flex-col gap-2'>
                            <h2 className='text-[20px] text-[#1D2130]'>Don’t destroy greenery and don’t spoil scenery.</h2>
                            <p className='text-[#525560] text-[16px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim</p>
                        </span>
                    </div>
                </div>

            </div>
        </div>
    );
}
