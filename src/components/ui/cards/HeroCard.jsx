import React from 'react'
import { twMerge } from 'tailwind-merge'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";               // core styles
import "swiper/css/navigation";    // for arrows
import "swiper/css/pagination"
import "swiper/css/autoplay";
import "swiper/css/effect-cube";
import { Navigation, Autoplay, Pagination, Zoom, EffectCube, EffectFade, EffectFlip, EffectCoverflow, EffectCreative } from "swiper/modules";

const HeroCard = ({ className, title, subTitle, arrayOfSrc = [] }) => {
    return (
        <div className={twMerge(`grid grid-cols-1 md:block p-6 px-8 sm:p-10 sm:px-16 md:px-14 md:py-10 bg-gradient-to-bl from-[#e0e4e5] to-[#f2f6f9] dark:from-[#1e2936] dark:to-[#0f1722] rounded-2xl dark:text-gray-300 shadow-[-20px_20px_50px_rgba(0,0,0,0.25),inset_-2px_2px_0px_white] dark:shadow-[inset_-2px_2px_1px_rgba(255,255,255,0.05),-20px_20px_40px_rgba(0,0,0,0.5)] transform-3d duration-300`, className)}>
            <Swiper
                modules={[Navigation, Autoplay, Pagination, Zoom, EffectCube]}
                // navigation      // enables left/right arrows
                spaceBetween={20}
                slidesPerView={1}
                className="max-w-full max-h-full"
                autoplay={{
                    delay: 3000,   // 3 seconds per slide
                    disableOnInteraction: false, // keeps autoplay after user clicks arrows
                }}
                speed={2000}
                pagination={{ clickable: true }}
                zoom={true}
                loop={true}
                effect="cube"
                grabCursor={true}
                cubeEffect={{
                    shadow: true,
                    slideShadows: true,
                    shadowOffset: 20,
                    shadowScale: 0.94,
                }}

            >
                {
                    arrayOfSrc.map((items, idx) => {
                        return (
                            <SwiperSlide key={idx} className="flex items-center justify-center text-white">
                                <img src={items.src} className='w-full rounded-2xl object-cover' alt="" />
                            </SwiperSlide>
                        )
                    })
                }
            </Swiper>
            <div className='mt-6 px-1'>
                <h2 className='text-lg sm:text-3xl md:text-2xl lg:text-3xl font-bold'>{title || "Title"}</h2>
                <h4 className='text-sm sm:text-xl md:text-lg lg:text-lg text-nowrap'>{subTitle || "SubTitle"}</h4>
            </div>
        </div>
    )
}

export default HeroCard
