import Image from 'next/image'
import React from 'react'

export default function Person({url,text,description}) {
  return (
    <div className='w-[302px]'>
        <Image src={url} width={302} height={192} alt='a1'/>
        <h1 className='mt-4 font-medium text-[20px] leading-[150%] tracking-[0px]'>{text}</h1>
        <p className='mt-2 text-[#525560] font-normal text-[16px] leading-[160%] tracking-[0px]'>{description}</p>
    </div>
  )
}
