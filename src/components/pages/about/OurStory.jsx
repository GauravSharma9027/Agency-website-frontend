import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { twMerge } from "tailwind-merge";

const timelineData = [
    {
        title: "The Beginning",
        description:
            "What began as a small idea soon transformed into a passion for building user-focused, scalable digital products.",
    },
    {
        title: "Our Mission",
        description:
            "We aim to empower startups and businesses with creative design, powerful technology, and measurable growth.",
    },
    {
        title: "Today",
        description:
            "With each project, we continue to push boundaries, delivering modern, responsive, and performance-driven solutions.",
    },
    {
        title: "The Future",
        description:
            "We’re on a journey to become a trusted partner for 100+ global brands, creating digital experiences that truly make an impact.",
    },
];

const OurStory = ({className}) => {
    const [indexNumber, setIndexNumber] = useState(null)
    return (
        <div className={twMerge(`md:flex gap-x-10 justify-between items-center`,className)}>
            <div className="flex flex-col md:gap-4 justify-center items-center">
                <h6 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl uppercase text-nowrap text-center font-[sans-serif] underline text-shadow-amber-800">Our Story</h6>
                <p className="text-xs sm:w-xl md:w-full md:text-xs font-medium uppercase mt-4 text-center font-[sans-serif]">
                    We started with a simple belief — that every brand deserves a strong
                    digital presence.
                </p>
            </div>

            <div className="mt-10 md:mt-0 space-y-6 md:space-y-8 px-4" >
                {timelineData.map((item, idx) => (
                    <div key={idx} onMouseMove={(e) => { e.preventDefault(); setIndexNumber(idx) }}>
                        <Card idx={idx} title={item.title} description={item.description} indexNumber={indexNumber} />
                    </div>
                ))}
            </div>
        </div>
    );
};

const Card = ({ title, description, idx, indexNumber }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, margin: "-46% 0px" }); // trigger when card center enters viewport
    return (
        <div
            ref={ref}
            className={`flex gap-x-6 items-center group transition-all duration-300 ${isInView?"scale-y-125":""}`}
        >
            {/* Timeline Dot */}
            <div className={`relative w-3 h-20 transition-all ${indexNumber === idx ? "group-hover:scale-y-125" : ""} duration-300 flex items-center`}>
                <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: isInView ? "100%" : 0 }}
                    transition={{ duration: 1.2 }}
                    className="w-full rounded-full bg-gradient-to-b from-amber-400 via-orange-400 to-red-400 origin-top"
                />
                <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: isInView ? 0 : "100%" }}
                    transition={{ duration: 1.2 }}
                    className="absolute left-0 w-full rounded-full bg-gray-600"
                />
            </div>

            {/* Card Content */}
            <div className="py-2">
                <h3 className="font-bold">{title}</h3>
                <h6 className="text-sm mt-2">{description}</h6>
            </div>
        </div>
    );
};

export default OurStory;
