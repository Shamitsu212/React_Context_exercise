import { useContext } from "react"
import styles from "./styles.module.css"

import { ThemeContext } from "../context/ThemeContext"
import Button from "./Button"

export default function Container({}) {

    const context = useContext(ThemeContext)

    if(!context){
        throw new Error("Ошибка в контексте ThemeContext")
    }

    const { theme } = context

    return(

        <div className={`${theme == "light" ? styles.lightContainer : styles.darkContainer} ${styles.Container}`}>
            <Button />
        </div>

    )
}