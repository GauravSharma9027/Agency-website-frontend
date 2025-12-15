import React, { useEffect, useState } from 'react'
import { twMerge } from 'tailwind-merge'
const CounterCard = ({ className, endNumber, label, duration = 2000 }) => {
    const [value, setValue] = useState(0);
    useEffect(() => {
        let start = 0;
        const increment = Math.ceil(endNumber / (duration / 16));
        let id = setInterval(() => {
            start += increment;
            if (start >= endNumber) {
                setValue(endNumber);
                clearInterval(id);
            } else {
                setValue(start);
            }
        }, 16);
        return () => clearInterval(id)
    }, [endNumber, duration])

    return (
        <div className={twMerge(`text-center dark:text-gray-300 cursor-context-menu transform-3d hover:scale-3d hover:scale-110 duration-300`, className)}>
            <h1 className='text-3xl sm:text-4xl md:text-4xl lg:text-4xl font-extrabold text-blue-700'>{value}</h1>
            <h4 className={twMerge(`dark:text-gray-300 font-medium text-xs sm:text-xl lg:text-sm text-nowrap`)}>{label || "Title"}</h4>
        </div>
    )
}

export default CounterCard
