import Image from "next/image";
import React from "react";

export default function Javas() {
  return (
    <section className="bg-[#EFF7F2] pb-16 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <h2
          className="pt-16 sm:pt-24 font-bold text-2xl sm:text-4xl lg:text-[48px]
            leading-[120%]
            text-[#1D2130]
          "
        >
          What we do for the environment
        </h2>

        <div
          className="
            mt-10 sm:mt-16
            grid
            grid-cols-1
            sm:grid-cols-2  
            lg:grid-cols-3
            gap-y-10 sm:gap-y-12
            gap-x-6 sm:gap-x-12 lg:gap-x-16
          "
        >
          {Array(6)
            .fill(0)
            .map((_, index) => (
              <div
                key={index}
                className="flex items-start gap-3 sm:gap-6"
              >
                <Image
                  src="/icon/icon.svg"
                  width={28}
                  height={28}
                  alt="icon"
                  className="mt-1"
                />

                <div>
                  <h3
                    className="
                      font-bold
                      text-lg sm:text-xl
                      leading-tight
                      text-[#1D2130]
                    "
                  >
                    Build Healthy Cities
                  </h3>

                  <p
                    className="
                      mt-2
                      max-w-full sm:max-w-[384px]
                      text-sm sm:text-base
                      leading-relaxed
                      text-[#525560]
                    "
                  >
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Suspendisse varius enim in eros elementum tristique.
                  </p>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
