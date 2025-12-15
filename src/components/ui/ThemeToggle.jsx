import PropTypes from "prop-types";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import { twMerge } from "tailwind-merge";
import { useThemeContext } from '../../context/theme/useThemeContext';

const ThemeToggle = ({ className = "" }) => {
    const { darkMode, setDarkMode } = useThemeContext();
    return (
        <button className={twMerge('relative h-6 w-11 md:w-14 md:h-8 lg:h-6 lg:w-11 px-1 py-1 flex items-center rounded-3xl border-2', className)} onClick={(e) => { e.preventDefault(); setDarkMode(!darkMode); }}>
            <span className={`absolute left-1 h-4 w-4 md:w-5 md:h-5 lg:w-4 lg:h-4 rounded-full transform-all duration-300 border-2 ${darkMode ? " translate-x-full p-[1px]" : " translate-x-0"}`}>
                {
                    darkMode ? (
                        <MdLightMode className='w-full h-full' />
                    ) : (
                        <MdDarkMode className='w-full h-full' />
                    )
                }
            </span>
        </button>
    )
}

ThemeToggle.PropTypes = {
    className: PropTypes.string,
}
export default ThemeToggle
