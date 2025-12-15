import useTheme from "../../hooks/theme/useTheme";
import { ThemeContext } from "../createContext";

const ThemeProvider = ({ children }) => {
    const [darkMode, setDarkMode] = useTheme(); // custom hook से state और toggle function
    return (
        <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
            {children}
        </ThemeContext.Provider>
    )
}

export default ThemeProvider;