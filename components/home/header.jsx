import React from 'react'
import { IoIosPlayCircle } from "react-icons/io";

export default function Header() {
  return (
    <div className="bg-[url(/header.png)] bg-cover bg-center bg-no-repeat">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="
          font-bold text-white
          text-[28px] sm:text-[36px] md:text-[48px] lg:text-[64px]
          leading-[1.2]
          pt-[60px] sm:pt-[80px] md:pt-[100px] lg:pt-[128px]
          pb-[24px] sm:pb-[32px] md:pb-[40px] lg:pb-[48px]
          text-center sm:text-left
        ">
          Save the environment <br />
          today for a better <br />
          tomorrow
        </h1>
        <div className="
          flex flex-col sm:flex-row gap-4 sm:gap-6 md:gap-10
          pb-[80px] sm:pb-[120px] md:pb-[160px]
          items-center sm:items-center
        ">
          <button className="
            bg-white text-[#1D2130]
            w-[140px] sm:w-[148px] h-[44px] sm:h-[51px]
            font-medium text-[14px] sm:text-[16px]
            rounded
            hover:bg-gray-200 transition-colors
          ">
            What we do
          </button>

          <span className="
            flex items-center gap-2 text-white
            cursor-pointer hover:text-gray-300 transition-colors
          ">
            <IoIosPlayCircle size={28} />
            <p className="font-medium text-[14px] sm:text-[16px] leading-none">
              Play Video
            </p>
          </span>
        </div>
        <div className=" 
          flex flex-col sm:flex-row gap-2 sm:gap-6
          items-center sm:items-center
          justify-center sm:justify-between
          pb-[24px] sm:pb-[40px] md:pb-[64px]
          text-center sm:text-left
        ">
          <p className="font-medium text-[14px] sm:text-[16px] md:text-[18px] text-white">
            23,800 trees planted
          </p>

          <div className="hidden sm:block w-full max-w-[861px] h-[1px] bg-[#E5E5E5]"></div>

          <p className="font-medium text-[14px] sm:text-[16px] md:text-[18px] text-white">
            5840 donations collected
          </p>
        </div>

      </div>
    </div>
  )
}
