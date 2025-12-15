// import React from "react";

// const ThreeDServicesCard = () => {
//     return (
//         <div className="w-[290px] h-[300px] [perspective:1000px] group">
//             {/* Card */}
//             <div className="relative h-full rounded-[50px] bg-gradient-to-br from-[#00ffd6] to-[#08e260] transition-all duration-500 ease-in-out [transform-style:preserve-3d] shadow-[rgba(5,71,17,0)_40px_50px_25px_-40px,rgba(5,71,17,0.2)_0px_25px_25px_-5px] group-hover:[transform:rotate3d(1,1,0,30deg)] group-hover:shadow-[rgba(5,71,17,0.3)_30px_50px_25px_-40px,rgba(5,71,17,0.1)_0px_25px_30px_0px]">

//                 {/* Glass Layer */}
//                 <div className="absolute inset-[8px] rounded-[55px] rounded-tr-[100%] bg-gradient-to-b from-[rgba(255,255,255,0.815)] to-[rgba(255,255,255,0.349)] border-l border-b border-white [transform:translate3d(0,0,25px)] transition-all duration-500 ease-in-out" />

//                 {/* Content */}
//                 <div className="p-[100px_60px_0px_30px] [transform:translate3d(0,0,26px)]">
//                     <span className="block text-[#00894d] font-extrabold text-[20px]">
//                         UIVERSE (3D UI)
//                     </span>
//                     <span className="block text-[#00894dc3] text-[15px] mt-[20px]">
//                         Create, share, and use beautiful custom elements made with CSS
//                     </span>
//                 </div>

//                 {/* Bottom */}
//                 <div className="absolute bottom-[20px] left-[20px] right-[20px] flex items-center justify-between p-[10px_12px] [transform:translate3d(0,0,26px)]">
//                     {/* Social Buttons */}
//                     <div className="flex gap-[10px] [transform-style:preserve-3d]">
//                         {[...Array(3)].map((_, i) => (
//                             <button
//                                 key={i}
//                                 className={`w-[30px] aspect-square grid place-content-center rounded-full bg-white border-none shadow-[rgba(5,71,17,0.5)_0px_7px_5px_-5px] transition-all duration-200 ease-in-out group-hover:[transform:translate3d(0,0,50px)] group-hover:shadow-[rgba(5,71,17,0.2)_-5px_20px_10px_0px]`}
//                                 style={{ transitionDelay: `${0.4 + i * 0.2}s` }}
//                             >
//                                 {i === 0 && (
//                                     <svg
//                                         viewBox="0 0 30 30"
//                                         xmlns="http://www.w3.org/2000/svg"
//                                         className="w-[15px] fill-[#00894d] group-hover:fill-white"
//                                     >
//                                         <path d="M 9.9980469 3 C 6.1390469 3 3 6.1419531 3 10.001953 L 3 20.001953 C 3 23.860953 6.1419531 27 10.001953 27 L 20.001953 27 C 23.860953 27 27 23.858047 27 19.998047 L 27 9.9980469 C 27 6.1390469 23.858047 3 19.998047 3 L 9.9980469 3 z M 22 7 C 22.552 7 23 7.448 23 8 C 23 8.552 22.552 9 22 9 C 21.448 9 21 8.552 21 8 C 21 7.448 21.448 7 22 7 z M 15 9 C 18.309 9 21 11.691 21 15 C 21 18.309 18.309 21 15 21 C 11.691 21 9 18.309 9 15 C 9 11.691 11.691 9 15 9 z M 15 11 A 4 4 0 0 0 11 15 A 4 4 0 0 0 15 19 A 4 4 0 0 0 19 15 A 4 4 0 0 0 15 11 z" />
//                                     </svg>
//                                 )}
//                                 {i === 1 && (
//                                     <svg
//                                         viewBox="0 0 512 512"
//                                         xmlns="http://www.w3.org/2000/svg"
//                                         className="w-[15px] fill-[#00894d] group-hover:fill-white"
//                                     >
//                                         <path d="M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106..." />
//                                     </svg>
//                                 )}
//                                 {i === 2 && (
//                                     <svg
//                                         viewBox="0 0 640 512"
//                                         xmlns="http://www.w3.org/2000/svg"
//                                         className="w-[15px] fill-[#00894d] group-hover:fill-white"
//                                     >
//                                         <path d="M524.531,69.836a1.5,1.5,0,0,0-.764-.7A485.065,485.065..." />
//                                     </svg>
//                                 )}
//                             </button>
//                         ))}
//                     </div>

//                     {/* View More */}
//                     <div className="flex items-center justify-end w-[40%] transition-all duration-200 ease-in-out hover:[transform:translate3d(0,0,10px)]">
//                         <button className="bg-transparent border-none text-[#00c37b] font-bold text-[12px]">
//                             View more
//                         </button>
//                         <svg
//                             className="max-h-[15px]"
//                             xmlns="http://www.w3.org/2000/svg"
//                             viewBox="0 0 24 24"
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             fill="none"
//                             stroke="#00c37b"
//                             strokeWidth="3"
//                         >
//                             <path d="m6 9 6 6 6-6" />
//                         </svg>
//                     </div>
//                 </div>

//                 {/* Logo Circles */}
//                 <div className="absolute right-0 top-0 [transform-style:preserve-3d]">
//                     {[1, 2, 3, 4, 5].map((n, i) => (
//                         <span
//                             key={n}
//                             className={`block absolute rounded-full top-0 right-0 aspect-square bg-[rgba(0,249,203,0.2)] shadow-[rgba(100,100,111,0.2)_-10px_10px_20px_0px] backdrop-blur-[5px] transition-all duration-500 ease-in-out`}
//                             style={{
//                                 width: `${170 - i * 30}px`,
//                                 top: `${8 + i * 7}px`,
//                                 right: `${8 + i * 7}px`,
//                                 transform: `translate3d(0,0,${20 + i * 20}px)`,
//                                 transitionDelay: `${i * 0.4}s`,
//                             }}
//                         >
//                             {n === 5 && (
//                                 <svg
//                                     xmlns="http://www.w3.org/2000/svg"
//                                     viewBox="0 0 29.667 31.69"
//                                     className="w-[20px] fill-white absolute inset-0 m-auto"
//                                 >
//                                     <path d="M12.827,1.628A1.561,1.561..." />
//                                 </svg>
//                             )}
//                         </span>
//                     ))}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default ThreeDServicesCard;


import React from "react";

/**
 * Reusable 3D Card Component
 * @param {string} title - Card heading text
 * @param {string} description - Description text
 * @param {string} buttonText - Button label (default: "View More")
 * @param {Array} icons - Array of SVG icons (React elements)
 * @param {string[]} gradient - [fromColor, toColor] Tailwind colors or HEX values
 * @param {string} height - card height (e.g., 'h-[300px]', 'h-[400px]')
 * @param {string} width - card width (e.g., 'w-[290px]', 'w-full')
 */

const ThreeDServicesCard = ({
    title = "UIVERSE (3D UI)",
    description = "Create, share, and use beautiful custom elements made with CSS",
    buttonText = "View more",
    icons = [],
    gradient = ["#00ffd6", "#08e260"],
    width = "w-[290px]",
    height = "h-[300px]",
}) => {
    return (
        <div className={`${width} ${height} [perspective:1000px] group`}>
            {/* Card */}
            <div
                className={`relative h-full rounded-[50px] bg-gradient-to-br from-[${gradient[0]}] to-[${gradient[1]}] transition-all duration-500 ease-in-out [transform-style:preserve-3d] shadow-[rgba(5,71,17,0)_40px_50px_25px_-40px,rgba(5,71,17,0.2)_0px_25px_25px_-5px] group-hover:[transform:rotate3d(1,1,0,30deg)] group-hover:shadow-[rgba(5,71,17,0.3)_30px_50px_25px_-40px,rgba(5,71,17,0.1)_0px_25px_30px_0px]`}
            >
                {/* Glass Layer */}
                <div className="absolute inset-[8px] rounded-[55px] rounded-tr-[100%] bg-gradient-to-b from-[rgba(255,255,255,0.815)] to-[rgba(255,255,255,0.349)] border-l border-b border-white [transform:translate3d(0,0,25px)] transition-all duration-500 ease-in-out" />

                {/* Content */}
                <div className="p-[100px_60px_0px_30px] [transform:translate3d(0,0,26px)]">
                    <span className="block text-[#00894d] font-extrabold text-[20px]">
                        {title}
                    </span>
                    <span className="block text-[#00894dc3] text-[15px] mt-[20px]">
                        {description}
                    </span>
                </div>

                {/* Bottom Section */}
                <div className="absolute bottom-[20px] left-[20px] right-[20px] flex items-center justify-between p-[10px_12px] [transform:translate3d(0,0,26px)]">
                    {/* Social Buttons */}
                    <div className="flex gap-[10px] [transform-style:preserve-3d]">
                        {icons.map((icon, i) => (
                            <button
                                key={i}
                                className="w-[30px] aspect-square grid place-content-center rounded-full bg-white border-none shadow-[rgba(5,71,17,0.5)_0px_7px_5px_-5px] transition-all duration-200 ease-in-out group-hover:[transform:translate3d(0,0,50px)] group-hover:shadow-[rgba(5,71,17,0.2)_-5px_20px_10px_0px]"
                                style={{ transitionDelay: `${0.4 + i * 0.2}s` }}
                            >
                                {icon}
                            </button>
                        ))}
                    </div>

                    {/* Button */}
                    <div className="flex items-center justify-end w-[40%] transition-all duration-200 ease-in-out hover:[transform:translate3d(0,0,10px)]">
                        <button className="bg-transparent border-none text-[#00c37b] font-bold text-[12px]">
                            {buttonText}
                        </button>
                        <svg
                            className="max-h-[15px]"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            fill="none"
                            stroke="#00c37b"
                            strokeWidth="3"
                        >
                            <path d="m6 9 6 6 6-6" />
                        </svg>
                    </div>
                </div>

                {/* Logo Circles */}
                <div className="absolute right-0 top-0 [transform-style:preserve-3d]">
                    {[1, 2, 3, 4, 5].map((n, i) => (
                        <span
                            key={n}
                            className="block absolute rounded-full top-0 right-0 aspect-square bg-[rgba(0,249,203,0.2)] shadow-[rgba(100,100,111,0.2)_-10px_10px_20px_0px] backdrop-blur-[5px] transition-all duration-500 ease-in-out"
                            style={{
                                width: `${170 - i * 30}px`,
                                top: `${8 + i * 7}px`,
                                right: `${8 + i * 7}px`,
                                transform: `translate3d(0,0,${20 + i * 20}px)`,
                                transitionDelay: `${i * 0.4}s`,
                            }}
                        >
                            {n === 5 && (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 29.667 31.69"
                                    className="w-[20px] fill-white absolute inset-0 m-auto"
                                >
                                    <path d="M12.827,1.628A1.561,1.561..." />
                                </svg>
                            )}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ThreeDServicesCard;
