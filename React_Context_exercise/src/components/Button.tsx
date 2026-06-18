import { MoonIcon, SunIcon } from "lucide-react";

import styles from "./styles.module.css"

import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function Button({}) {

    const context = useContext(ThemeContext)

    if(!context){
        throw new Error("Ошибка в контексте ThemeContext")
    }

    const {theme, setTheme} = context

    return(

        <button className={`${theme == "light" ? styles.lightButton : styles.darkButton} ${styles.Button}`} onClick={() => setTheme(theme == "light" ? "dark" : "light")}>
            
            {theme == "light" ? 
            
            <MoonIcon size={48} color="black"/>
                :
            <SunIcon size={48} color="white"/>

            }

        </button>

    )
}