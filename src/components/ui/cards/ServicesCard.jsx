import { FaLaptopCode, FaShieldAlt, FaWrench } from "react-icons/fa";
import { Link } from "react-router-dom";
import { twMerge } from "tailwind-merge";



export default function ServicesCard({ title, icon, description, onMouseEnter, onMouseLeave, className }) {

    return (
        <div
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            className={twMerge(` p-6 rounded-2xl bg-gradient-to-bl from-[#e0e4e5] to-[#f2f6f9]  dark:from-[#1e2936] dark:to-[#0f1722] hover:shadow-[inset_-2px_2px_1px_#fff,-20px_20px_40px_rgba(0,0,0,0.25)] dark:shadow-[inset_-2px_2px_1px_rgba(255,255,255,0.05),-20px_20px_40px_rgba(0,0,0,0.5)] grid gap-3 transition-all duration-300 cursor-pointer`,className)}
        >
            {/* Title + Icon */}
            <div className="flex items-end justify-between">
                <h2 className="text-xl uppercase font-medium text-gray-800 break-words">
                    {title || "title"}
                </h2>
                <span className="text-4xl bg-gradient-to-r from-red-500 to-blue-500 text-transparent bg-clip-text">
                    {icon || "icon"}
                </span>
            </div>

            {/* Content */}
            <div className="text-gray-600 leading-relaxed">
                <p className="line-clamp-2">{description || "description"}</p>
            </div>

            {/* Bottom Bar */}
            <div className="relative grid items-center">
                <div className=" h-[2px] bg-gray-600 bg-gradient-to-r from-red-500 to-blue-500 mt-2 transition-all duration-300"></div>
                <Link to="/services" className="hidden ring-2 absolute -top-1 right-3 px-3 py-0.5 lg:pb-0.5 bg-blue-600 hover:bg-blue-500 rounded-[50rem] text-sm font-bold text-white cursor-pointer group-hover:flex justify-center items-center transition-all duration-300">more...</Link>
            </div>
        </div>
    );
}
