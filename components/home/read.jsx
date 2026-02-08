import React from 'react'
import Person from '../ui/person'

export default function Read() {
  return (
    <div className='max-w-7xl m-auto mt-[96px]'>
            <div className='flex justify-between items-center'>
                <h2 className='font-medium text-[40px] leading-[140%] tracking-[0px]'>Read Our News</h2>
    <div className='w-[981px] h-[1px] bg-[#E5E5E5]'></div>
            </div>
        <div className=' flex justify-center gap-6 mt-12'>
            <Person url={'/a1.png'} text={'Don’t destroy greenery and don’t spoil scenery'} description={'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim'}/>
            <Person url={'/a2.png'} text={' Is climate change happening faster than expected?'} description={'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim'}/>
            <Person url={'/a3.png'} text={'Top 10 facts about wind farms you didn`t know'} description={'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim'}/>
            <Person url={'/a4.png'} text={'Our goal is to make water available for everyone'} description={'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim'}/>
        </div>
    </div>
  )
}
