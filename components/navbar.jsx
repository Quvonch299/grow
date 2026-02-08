'use client'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import React, { useState } from 'react'

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  let bgColor = 'bg-white'

  if (pathname === '/media') bgColor = 'bg-[#EFF7F2]'
  if (pathname === '/cantact') bgColor = 'bg-[#EBF0F9]'

  const link = [
    { name: 'Home', href: '/' },
    { name: 'What We Do', href: '/wedo' },
    { name: 'Media', href: '/media' },
    { name: 'Contact', href: '/cantact' },
  ]

  return (
    <div className={bgColor}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between py-3 sm:py-5 relative">

        <div className="flex justify-between w-full sm:w-auto items-center">
          <Image src="/logo.png" width={130} height={26} alt="logo" />

          <button
            className="sm:hidden text-2xl"
            onClick={() => setOpen(!open)}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>

        <div className={`flex flex-col sm:flex-row gap-4 sm:gap-10 mt-4 sm:mt-0 sm:items-center w-full sm:w-auto bg-black sm:bg-transparent p-4 sm:p-0 rounded-lg sm:rounded-none absolute sm:static top-full left-0 transition-all duration-300 ${open ? 'block' : 'hidden sm:flex'}`}>
          {link.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`font-medium text-base ${
                pathname === item.href
                  ? 'text-[#0B0706]'
                  : 'text-white sm:text-[#525560]'
              } hover:text-[#70C174]`}
            >
              {item.name}
            </a>
          ))}

          <button className="bg-[#1D2130] w-full sm:w-[115px] h-[43px] rounded-[4px] text-white mt-2 sm:mt-0 hover:bg-[#0B0706] transition-colors">
            Donate
          </button>
        </div>

      </nav>
    </div>
  )
}
  