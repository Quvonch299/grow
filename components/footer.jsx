import Image from 'next/image'
import React from 'react'

export default function Footer() {
    return (
        <div className='bg-[black] pt-[96px] pb-[96px]'>
            <div className='max-w-7xl m-auto flex justify-between'>
                <div>
                    <Image src={'/LogoWhite.png'} width={110} height={22.278480529785156} alt='logo' />
                </div>
                <div className='flex gap-22'>
                    <div>
                    <h2 className='text-white font-bold text-base leading-[160%] tracking-normal'>Our team</h2>
                    <p className='mt-[24px] text-[#FFFFFF] font-normal text-sm leading-[160%] tracking-normal'>About us</p>
                    <p className='mt-[24px] text-[#FFFFFF] font-normal text-sm leading-[160%] tracking-normal'>Team</p>
                    <p className='mt-[24px] text-[#FFFFFF] font-normal text-sm leading-[160%] tracking-normal'>What we do</p>
                    <p className='mt-[24px] text-[#FFFFFF] font-normal text-sm leading-[160%] tracking-normal'>Contact</p>
                    </div>
                    <div>
                    <h2 className='text-white font-bold text-base leading-[160%] tracking-normal'>More</h2>
                    <p className='mt-[24px] text-[#FFFFFF] font-normal text-sm leading-[160%] tracking-normal'>Projects</p>
                    <p className='mt-[24px] text-[#FFFFFF] font-normal text-sm leading-[160%] tracking-normal'>Events</p>
                    <p className='mt-[24px] text-[#FFFFFF] font-normal text-sm leading-[160%] tracking-normal'>Donate</p>
                    <p className='mt-[24px] text-[#FFFFFF] font-normal text-sm leading-[160%] tracking-normal'>Blog</p>
                    </div>
                    <div>
                    <h2 className='text-white font-bold text-base leading-[160%] tracking-normal'>Connect </h2>
                    <p className='mt-[24px] text-[#FFFFFF] font-normal text-sm leading-[160%] tracking-normal'>Facebook</p>
                    <p className='mt-[24px] text-[#FFFFFF] font-normal text-sm leading-[160%] tracking-normal'>Instagram</p>
                    <p className='mt-[24px] text-[#FFFFFF] font-normal text-sm leading-[160%] tracking-normal'>Twitter</p>
                    <p className='mt-[24px] text-[#FFFFFF] font-normal text-sm leading-[160%] tracking-normal'>Linkdin</p>
                    </div>
                </div>
                <div>
                    <h2 className=' mb-[32px] font-bold text-[40px] leading-[140%] tracking-normal text-[#FFF]'>Subscribe to get latest <br/> updates</h2>
                <span className=''>
                    <input className='w-[456px] h-[64px] border border-[#EBF0F94D] px-6 outline-none rounded-[4px] text-[#EBF0F94D] font-normal text-base  leading-[100%] tracking-normal' placeholder='Your email' type="text" name="" id=""/>
                    <button className='w-[136px] rounded-[4px]  h-[64px] text-[#1D2130] bg-white font-medium text-base leading-[100%] tracking-normal'>Subscribe</button>
                </span>
                </div>
            </div>
        </div>
    )
}
