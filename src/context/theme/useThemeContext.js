import { useContext } from "react";
import ThemeProvider from "./ThemeProvider";
import { ThemeContext } from "../createContext";


export const useThemeContext = () => useContext(ThemeContext)