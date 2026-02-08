import React from 'react'
import EventCard from '../ui/eventcard'

export default function Event() {
  return (
    <div className='max-w-7xl m-auto mt-[96px] mb-[96px]'>
         <div className='flex justify-between items-center'>
            <h2 className='font-medium text-[40px] leading-[140%] tracking-[0px]'>Our Events</h2>
<div className='w-[981px] h-[1px] bg-[#E5E5E5]'></div>
        </div>
        <div className='flex mt-12 justify-center gap-6'>
            <EventCard/>
            <EventCard/>
        </div>
    </div>
  )
}
