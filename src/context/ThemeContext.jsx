import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [isDark, setIsDark] = useState(() => {
        // load from localStorage
        return localStorage.getItem("theme") === "dark";
    });

    const toggleTheme = () => {
        setIsDark((prev) => !prev);
    };

    // apply class + save
    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        } else {


            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        }
    }, [isDark]);

    return (
        <ThemeContext.Provider value={{ isDark, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);