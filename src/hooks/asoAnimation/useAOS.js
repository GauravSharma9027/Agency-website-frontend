// src/hooks/useAOS.js
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export const useAOS = (options = {}) => {
    useEffect(() => {
        AOS.init({
            duration: 800,
            // once: true,
            easing: "ease-in-out",
            ...options, // merge custom options
        });
    }, [options]);

    return AOS; // future me manual refresh bhi kar sakte ho
};
