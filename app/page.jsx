import About from '@/components/home/about'
import DonationsSection from '@/components/home/donationsSection'
import Envirement from '@/components/home/envirement'
import Event from '@/components/home/event'
import Header from '@/components/home/header'
import Project from '@/components/home/project'
import Read from '@/components/home/read'
import WeDo from '@/components/home/wedo'
import React from 'react'

export default function page() {
  return (
    <div>
      <Header/>
      <About/>
      <WeDo/>
      <Project/>
      <DonationsSection/>
      <Envirement/>
      <Read/>
      <Event/>
    </div>
  )
}
