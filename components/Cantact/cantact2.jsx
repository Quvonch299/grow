import Image from 'next/image';
import React from 'react';

export default function CantactHero() {
    return (
        <div className='bg-[#EBF0F9]'>

            <div className=" max-w-7xl mx-auto pt-[64px] sm:pt-[96px] px-4 sm:px-6 lg:px-8 pb-[120px] flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-20">
                <div className="w-full lg:w-[607px] flex flex-col">
                    <span className="flex items-center gap-3 sm:gap-6">
                        <div className="w-[60px] sm:w-[72px] bg-[#1D2130] h-[2px]"></div>
                        <h2 className="text-[#1D2130] font-bold text-[14px] sm:text-[16px] leading-[100%] tracking-[2px] uppercase">
                            Contact us
                        </h2>
                    </span>

                    <h2 className="text-[#1D2130] mt-6 sm:mt-8 font-bold text-[28px] sm:text-[36px] md:text-[48px] leading-[120%] tracking-[0px]">
                        We`d love to hear from you</h2>

                    <p className="text-[#525560] mt-6 sm:mt-8 font-normal text-[14px] sm:text-[16px] leading-[160%] tracking-[0px]">
                        Have any question in mind or want to enquire? Please feel free to contact us through the form or the following details.                    </p>

                    <button className="w-[140px] sm:w-[146px] h-[44px] sm:h-[51px] rounded-[4px] bg-[#70C174] mt-6 sm:mt-12 text-white font-medium hover:bg-green-600 transition-colors">
                        Learn more
                    </button>
                </div>
                <div className="w-full grid-cols-1 grid gap-[46px] sm:w-[592px]   ">
                    <div className='flex flex-col gap-[10px]'>
                        <h2 className='text-[#1D2130] font-bold text-[24px]'>Let`s talk! </h2>
                        <span className='flex gap-[32px]'>
                            <h2 className='text-[16px] text-[#1D2130]'>hello@finsweet.com</h2>
                            <p className='text-[#525560] text-[16px]'>+1 23 456 789</p>
                        </span>
                    </div>
                    <div className='flex flex-col gap-[10px]'>
                        <h2 className='text-[#1D2130] font-bold text-[24px]'>Let`s talk! </h2>
                        <span className='flex gap-[32px]'>
                            <h2 className='text-[16px] text-[#1D2130]'>hello@finsweet.com</h2>
                            <p className='text-[#525560] text-[16px]'>+1 23 456 789</p>
                        </span>
                    </div>
                    <div className='flex flex-col gap-[10px]'>
                        <h2 className='text-[#1D2130] font-bold text-[24px]'>Let`s talk! </h2>
                        <span className='flex gap-[32px]'>
                            <h2 className='text-[16px] text-[#1D2130]'>hello@finsweet.com</h2>
                            <p className='text-[#525560] text-[16px]'>+1 23 456 789</p>
                        </span>
                    </div>

                </div>

            </div>
        </div>
    );
}
