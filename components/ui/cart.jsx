import React from "react";

const SimpleCard = ({ title, description, imageUrl, buttonText, onClick }) => {
  return (
    <div className="relative w-full sm:w-[411px] h-[421px] rounded-[12px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">

      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${imageUrl})` }}
      ></div>

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/70"></div> 

      {/* CONTENT */}
      <div className="relative p-6 sm:p-[48px] text-white flex flex-col h-full">
        <div>
          <h2 className="font-bold text-[24px] sm:text-[28px] leading-[1.5] tracking-normal mt-6 sm:mt-[32px]">
            {title}
          </h2>
          <p className="font-normal text-[14px] sm:text-[16px] leading-[1.6] tracking-normal mt-3 sm:mt-4">
            {description}
          </p>
        </div>

        <button
          onClick={onClick}
          className="mt-auto cursor-pointer font-medium text-[14px] sm:text-[16px] leading-[1] tracking-normal w-[132px] h-[44px] sm:h-[51px] text-[#1D2130] bg-white rounded-[4px] hover:bg-gray-200 transition-colors"
        >
          {buttonText}
        </button>
      </div>
 
    </div>
  );
};

export default SimpleCard;
