import { useEffect, useState } from 'react';
import { FiMenu } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import { NavLink, useLocation } from "react-router-dom";
import image from "../../../assets/profile.png";
import Button from '../../ui/buttons/Button';
import ThemeToggle from '../../ui/ThemeToggle';

const Navbar = () => {
    const location = useLocation();
    const [activePath, setActivePath] = useState(location.pathname);
    const [loaded, setLoaded] = useState(false);
    // const [navSlider, setNavSlider] = useState(false)
    useEffect(() => {
        setLoaded(false)
        const timeout = setTimeout(() => {
            setActivePath(location.pathname);
            setLoaded(true)
            return () => clearTimeout(timeout);
        }, 10);
    }, [location.pathname]);

    const navItems = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Services", path: "/services" },
        { name: "Projects", path: "/projects" },
        { name: "Team", path: "/team" },
        { name: "Testimonials", path: "/testimonials" },
        { name: "Contact Us", path: "/contact-us" }
    ]
    const [hiddenAndShow, setHiddenAndShow] = useState(false);
    return (
        <div className='text-center text-nowrap  dark:text-gray-400'>
            <div className={`bg-stone-200 dark:bg-[#111827] dark:text-stone-200 text-black ${loaded && hiddenAndShow ? 'flex translate-x-0' : "translate-x-full "} lg:translate-x-0 lg:flex justify-between h-[100vh] lg:h-16 w-[100%] fixed top-0 z-50 transform transition-transform duration-300`}>
                <div className='h-[100%] px-4 sm:px-6 md:px-8 lg:py-1 w-[80vw] lg:w-[100vw] lg:flex justify-between items-center'>
                    <div className='flex items-end text-nowrap gap-2 '>
                        <span className='bg-amber-300 p-1 rounded-lg w-16  lg:w-10 lg:h-10'><img src={image} className='object-cover rounded' alt="" /></span>
                        <h2 className='text-3xl md:text-4xl lg:text-lg text-end font-bold'>Creative Agency</h2>
                    </div>
                    <div className='flex flex-col lg:flex-row lg:items-center gap-6'>
                        <div className='flex flex-col lg:flex-row space-y-3 md:space-y-5 lg:space-y-0 mt-4 md:mt-6 lg:mt-0 lg:mr-2'>
                            {
                                navItems.map((items, ind) => {
                                    return (
                                        <NavLink key={ind} to={items.path}
                                            className={({ isActive }) =>
                                                `relative text-nowrap text-start text-2xl md:text-3xl lg:text-sm xxl:text-lg font-medium lg:font-bold py-1 px-2 rounded-lg lg:rounded-none transform-3d duration-300 hover:scale-105 lg:hover:scale-110 ${isActive ? "lg:text-gray-600 lg:dark:text-gray-400" : ""}`
                                            }
                                        >
                                            {items.name}
                                            {/* animated underline */}
                                            <span className={`hidden lg:block absolute bottom-0 left-0 h-[2px] bg-gray-400  dark:bg-gray-300 transition-all duration-300 ${loaded && activePath === items.path ? "w-full" : "w-0"}`}></span>
                                        </NavLink>
                                    )
                                })
                            }
                        </div>
                        <span className='hidden lg:block'>
                            <ThemeToggle />
                        </span>
                        <Button buttonName="Get a Free Demo" className='mt-10 lg:mt-0 text-xl lg:text-sm font-semibold flex justify-between items-center px-6 py-3 lg:px-4 lg:py-2 bg-blue-500 text-white rounded-lg' />
                    </div>
                </div>
                <div className='flex justify-end p-4 w-[20vw] cursor-pointer lg:hidden'><RxCross2 size={35} className='md:w-14 md:h-14' onClick={(e) => { e.preventDefault(); setHiddenAndShow(!hiddenAndShow) }} /></div>
            </div>

            {/* only upto md size */}
            <div className={`lg:hidden w-[100vw] flex z-50 justify-between bg-stone-200 dark:bg-[#111827] dark:text-stone-200 items-center px-4 sm:px-6 md:px-8 py-2 md:py-3 transition-all duration-300 fixed top-0 left-0 ${hiddenAndShow ? 'translate-x-full' : " translate-x-0"}`}>
                <div className='flex items-end gap-2'>
                    <span className='bg-amber-300 p-1 rounded-lg'><img src={image} width={35} height={35} className='object-cover md:w-14 md:h-14' alt="" /></span>
                    <h2 className='text-3xl md:text-4xl lg:text-lg text-end font-bold hidden md:block'>Creative Agency</h2>
                </div>
                <div className='flex gap-4 items-center'>
                    <ThemeToggle />
                    <FiMenu size={30} className='cursor-pointer md:w-14 md:h-14' onClick={(e) => { e.preventDefault(); setHiddenAndShow(!hiddenAndShow) }} />
                </div>
            </div>
        </div>
    )
}

export default Navbar
