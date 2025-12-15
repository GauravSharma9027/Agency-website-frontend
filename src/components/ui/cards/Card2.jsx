import React from "react";

const Card2 = ({
    title,
    description,
    gradient = "dark:from-[#080509] dark:via-[#1a171c] dark:to-[#080509] from-[#e0e4e5] via-[#f5f5f5] to-[#eaeaea]",
    icon
}) => {
    return (
        <div className="md:min-w-[400px] w-full ">
            <div
                className={`relative rounded-[45px] px-8 py-6 bg-gradient-to-tr ${gradient} border-t-2 shadow`}
            >

                {/* Icon */}
                {icon && <div className="mb-4 text-4xl">{icon}</div>}

                {/* Title */}
                <p className="font-semibold dark:text-white tracking-[-0.02em] text-[28px] pb-2 text-nowrap">
                    {title}
                </p>

                {/* Description */}
                <p className="font-semibold dark:text-white/50 text-base max-w-[470px]">
                    {description}
                </p>
            </div>
        </div>
    );
};

export default Card2;
