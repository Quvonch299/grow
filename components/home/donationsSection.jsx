import Image from 'next/image'
import React from 'react'

export default function DonationsSection() {
    return (
        <div className='bg-black mt-[96px] '>
            <div className='max-w-7xl pb-[96px] items-center m-auto flex justify-between pt-[96px]'>
                <div className=''>
                    <h1 className='text-white font-bold text-[48px] leading-[1.2] tracking-normal'>How we spend your <br /> donations and where it goes</h1>
                    <p className='pt-[16px] text-[#FFFFFF] font-normal text-[16px] leading-[1.6] tracking-normal'>We understand that when you make a  donation, you want to know exactly where your <br /> money is going and we pledge to be transparent.</p>
                    <div className='pt-[32px] 3'>
                        <div className='flex justify-between'>
                            <span className='flex gap-[8px] items-center'>
                                <div className='w-4 h-4 bg-[#BEF3C0] rounded-[4px]'></div>
                                <p className='text-[#FFFF]  font-medium text-[16px] leading-[1.6] tracking-normal'>40% planting trees</p>
                            </span>
                            <span className='flex gap-[8px] items-center'>
                                <div className='w-4 h-4 bg-[#AC94F1] rounded-[4px]'></div>
                                <p className='text-[#FFFF]  font-medium text-[16px] leading-[1.6] tracking-normal'>35% cleanliness program</p>
                            </span>
                            <span className='flex gap-[8px] items-center'>
                                <div className='w-4 h-4 bg-[#FFF0CA] rounded-[4px]'></div>
                                <p className='text-[#FFFF]  font-medium text-[16px] leading-[1.6] tracking-normal'>10% helping people</p>
                            </span>
                        </div>
                        <div className='flex mt-[16px] justify-between'>
                            <span className='flex gap-[8px] items-center'>
                                <div className='w-4 h-4 bg-[#F9CF64] rounded-[4px]'></div>
                                <p className='text-[#FFFF]  font-medium text-[16px] leading-[1.6] tracking-normal'>10% animal safety</p>
                            </span>
                            <span className='flex gap-[8px] items-center'>
                                <div className='w-4 h-4 bg-[#F38FBF] rounded-[4px]'></div>
                                <p className='text-[#FFFF]  font-medium text-[16px] leading-[1.6] tracking-normal'>5% feeding the poor</p>
                            </span>
                            <div></div>
                            <div></div>
                            <div></div>
                            <div></div>
                        </div>
                    </div>
                </div>
                <div>
                    <Image src={'/statistica.png'} width={375} height={375} alt='qa' />
                </div>
            </div>
        </div>
    )
}
