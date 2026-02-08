import Envirement from '@/components/home/envirement'
import Event from '@/components/home/event'
import Project from '@/components/home/project'
import Read from '@/components/home/read'
import Hero from '@/components/WeDo/hero'
import Javas from '@/components/WeDo/javas'
import React from 'react'

export default function page() {
  return (
    <div>
      <Hero />
      <Javas/>
      <Project />
      <Envirement />
      <Read />
      <Event />
    </div>
  )
}
