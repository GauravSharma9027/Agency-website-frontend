import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-cards";

import { EffectCards } from "swiper/modules";

const CardEffectSwiper = () => {
    return (
        <Swiper
            effect={"cards"}
            grabCursor={true}
            modules={[EffectCards]}
            className="w-64 h-80"
        >
            <SwiperSlide className="bg-red-500 flex items-center justify-center text-white font-bold text-xl rounded-lg">
                Card 1
            </SwiperSlide>
            <SwiperSlide className="bg-blue-500 flex items-center justify-center text-white font-bold text-xl rounded-lg">
                Card 2
            </SwiperSlide>
            <SwiperSlide className="bg-green-500 flex items-center justify-center text-white font-bold text-xl rounded-lg">
                Card 3
            </SwiperSlide>
            <SwiperSlide className="bg-purple-500 flex items-center justify-center text-white font-bold text-xl rounded-lg">
                Card 4
            </SwiperSlide>
        </Swiper>
    );
};

export default CardEffectSwiper;
