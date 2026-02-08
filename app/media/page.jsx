import Event from '@/components/home/event'
import Read from '@/components/home/read'
import MediaHero from '@/components/Media/mediaHero'
import React from 'react'

export default function page() {
  return (
    <div>
      <MediaHero/>
      <Read />
      <Event />
    </div>
  )
}
