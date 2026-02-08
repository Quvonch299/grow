import Image from "next/image";
import React from "react";

export default function Hero() {
    return (
        <section className="pb-16 sm:pb-24">
            <div className="
        max-w-7xl mx-auto
        mt-16 sm:mt-24
        px-4 sm:px-6 lg:px-8
        pt-20 sm:pt-36
        flex flex-col
        lg:flex-row
        items-start lg:items-center
        justify-between
        gap-10 lg:gap-20
      ">
                <div className="w-full lg:max-w-[607px]">
                    <div className="flex items-center gap-3 sm:gap-6">
                        <span className="w-14 sm:w-18 h-[2px] bg-[#1D2130]" />
                        <h2 className="
              text-[#1D2130]
              text-xs sm:text-sm
              font-bold
              tracking-[2px]
              uppercase
            ">
                            What we do
                        </h2>
                    </div>

                    <h1 className="
            mt-6 sm:mt-8
            text-[#1D2130]
            font-bold
            text-2xl sm:text-4xl md:text-5xl
            leading-tight
          ">
                        We are working <br className="hidden sm:block" />
                        worldwide
                    </h1>

                    <p className="
            mt-6 sm:mt-8
            text-[#525560]
            text-sm sm:text-base
            leading-relaxed
          ">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Suspendisse varius enim in eros elementum tristique.
                        Duis cursus, mi quis viverra ornare.
                    </p>
                </div>
                <div className="
          w-full
          sm:max-w-[480px]
          mx-auto
          lg:mx-0
          flex justify-center lg:justify-end
        ">
                    <Image
                        src="/wedo.png"
                        width={480}
                        height={578}
                        alt="Dog and Person"
                        className="w-full h-auto rounded-lg object-cover"
                        priority
                    />
                </div>
            </div>
        </section>
    );
}
