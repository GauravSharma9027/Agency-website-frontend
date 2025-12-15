import React, { useEffect, useState } from 'react'

const WhatClientSay = ({descriptions}) => {
    const [activeIndex, setActiveIndex] = useState(1);

    // auto rotate cards every 2 sec
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % 3);
        }, 4000);
        return () => clearInterval(interval);
    }, []);
    return (
        <section className='bg-stone-100 dark:bg-[#090c15] dark:text-gray-300 p-6 sm:p-8 md:p-10 rounded-2xl shadow dark:shadow dark:shadow-gray-400'>
            <label className='flex justify-center text-xl lg:text-2xl font-bold'>What clients say</label>
            <div className="flex flex-col items-center mt-12 lg:mt-16 space-y-6 sm:px-20 relative h-30 ">
                {descriptions.map((desc, index) => {
                    let classes = "transition-all duration-[1000ms] absolute w-[80%] sm:w-[60%] rounded-xl px-3 sm:px-10 lg:px-24 py-4";

                    // calculate visual position relative to activeIndex
                    if (index === activeIndex) {
                        // middle (highlight)
                        classes += " scale-105 z-10 shadow-[inset_-2px_2px_1px_#fff,-20px_20px_40px_rgba(0,0,0,0.25)] dark:shadow-[inset_-2px_2px_1px_rgba(255,255,255,0.05),-20px_20px_40px_rgba(0,0,0,0.5)]";
                    } else if ((index + 1) % 3 === activeIndex) {
                        // card below middle
                        classes += " scale-95 blur-xs z-5 translate-y-8";
                    } else if ((index + 2) % 3 === activeIndex) {
                        // card above middle
                        classes += " scale-95 blur-xs z-0 -translate-y-8";
                    }

                    return (
                        <span key={index} className={`bg-gradient-to-bl bg-[#e0e4e5] dark:from-[#1e2936] dark:to-[#0f1722] ${classes}`}>
                            <p className="w-full line-clamp-2 leading-relaxed text-center">{desc}</p>
                        </span>
                    );
                })}
            </div>
        </section>
    )
}

export default WhatClientSay
