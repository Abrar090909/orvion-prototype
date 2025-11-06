import React from "react";
import { ReactComponent as LightIcon } from "../assets/icons/light.svg";
import { ReactComponent as DarkIcon } from "../assets/icons/dark.svg";
import "./ThemeToggle.css";


export default function ThemeToggle({ darkMode, setDarkMode }) {
return (
<button
className="theme-toggle-btn"
onClick={() => setDarkMode(!darkMode)}
>
{darkMode ? <DarkIcon /> : <LightIcon />}
</button>
);
}