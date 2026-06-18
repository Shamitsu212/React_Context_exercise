import { useContext } from 'react'
import styles from './App.module.css'

import Container from './components/Container'
import { ThemeContext } from './context/ThemeContext'

function App() {
  
  const context = useContext(ThemeContext)

  if(!context){
    throw new Error("Ошибка в контексте ThemeContext")
  }

  const {theme} = context

  return (

    <div className={`${theme == "light" ? styles.lightApp : styles.darkApp} ${styles.App}`}>
        <Container />
    </div>

  )
}

export default App
