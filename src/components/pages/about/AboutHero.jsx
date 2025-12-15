import { Stars } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import React, { useEffect, useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import {
    useMotionTemplate,
    useMotionValue,
    motion,
    animate,
} from "framer-motion";

// 🎨 Dark mode colors
const COLORS_TOP_DARK = ["#13FFAA", "#1E67C6", "#CE84CF", "#DD335C"];
// 🎨 Light mode colors
const COLORS_TOP_LIGHT = ["#FF6B6B", "#FFB347", "#6BCB77", "#4D96FF"];

export const AboutHero = () => {
    const [isDark, setIsDark] = useState(
        document.documentElement.classList.contains("dark")
    );

    // 🔎 Listen for theme change
    useEffect(() => {
        const observer = new MutationObserver(() => {
            setIsDark(document.documentElement.classList.contains("dark"));
        });

        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ["class"],
        });

        return () => observer.disconnect();
    }, []);

    const COLORS = isDark ? COLORS_TOP_DARK : COLORS_TOP_LIGHT;

    const color = useMotionValue(COLORS[0]);

    useEffect(() => {
        animate(color, COLORS, {
            ease: "easeInOut",
            duration: 10,
            repeat: Infinity,
            repeatType: "mirror",
        });
    }, [isDark]);

    const backgroundImage = useMotionTemplate`
    radial-gradient(125% 125% at 50% 0%, 
      ${isDark ? "#020617" : "#ffffff"} 50%, 
      ${color})`;

    const border = useMotionTemplate`1px solid ${color}`;
    const boxShadow = useMotionTemplate`0px 4px 24px ${color}`;


    // 
    const skills = [
        { buttonName: "React.JS" },
        { buttonName: "Node.JS" },
        { buttonName: "Express.JS" },
        { buttonName: "MongoDB" },
        { buttonName: "Javascript" },
        { buttonName: "HTML-5" },
        { buttonName: "CSS-3" },
        { buttonName: "Three JS" }
    ]
    return (
        <motion.section
            style={{ backgroundImage }}
            className="h-[70vh] md:h-full rounded-b-4xl relative grid place-content-center overflow-hidden 
        bg-gray-50 text-gray-900
        dark:bg-gray-950 dark:text-gray-200
        px-4 md:px-10 pt-20 pb-14"
        >
            <div className="relative z-10 flex flex-col items-center">
                <span className="mb-1.5 inline-block rounded-full 
          bg-gray-300/50 dark:bg-gray-600/50 
          px-5 py-1.5 text-sm"
                >
                    Beta Now Live!
                </span>

                <h1 className="max-w-5xl bg-gradient-to-br mt-2 
          from-gray-900 to-gray-700 
          dark:from-white dark:to-gray-400 
          bg-clip-text text-center text-4xl font-bold leading-tight text-transparent 
          sm:text-5xl sm:leading-tight md:text-5xl lg:text-6xl md:leading-tight"
                >
                    We design and build digital products that grow businesses.
                </h1>

                <p className="my-6 max-w-lg text-center text-base leading-relaxed 
          sm:text-lg md:leading-relaxed"
                >
                    We design and build premium web experiences — fast, accessible and conversion focused.
                </p>

                <motion.button
                    style={{ border, boxShadow }}
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    className="group relative flex w-fit items-center gap-1.5 rounded-full 
            bg-gray-100/50 text-gray-900 hover:bg-gray-200 
            dark:bg-gray-950/10 dark:text-gray-50 dark:hover:bg-gray-950/50 
            px-10 py-4 transition-colors cursor-pointer"
                >
                    Start free trial
                    <FiArrowRight className="transition-transform group-hover:-rotate-45 group-active:-rotate-12" />
                </motion.button>
            </div>

            <div className="absolute inset-0 z-0">
                <Canvas>
                    <Stars radius={50} count={2500} factor={4} fade speed={2} />
                </Canvas>
            </div>

            <div className="flex overflow-x-auto overflow-y-hidden scrollbar-none gap-x-4 mt-14">
                {
                    skills.map((items, idx) => {
                        return (
                            <motion.button
                            key={idx}
                                style={{ border, boxShadow }}
                                whileHover={{ scale: 1.015 }}
                                whileTap={{ scale: 0.985 }}
                                className="group relative flex w-fit items-center gap-1.5 rounded-full 
            bg-gray-100/50 text-gray-900 hover:bg-gray-200 
            dark:bg-gray-950/10 dark:text-gray-50 dark:hover:bg-gray-950/50 
            px-6 py-1.5 text-nowrap transition-colors"
                            >{items.buttonName}</motion.button>
                        )
                    })
                }
            </div>
        </motion.section>
    );
};

export default AboutHero;
