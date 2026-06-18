import { createContext, useState, type ReactNode, type SetStateAction } from "react";


interface ProviderProps {
    children: ReactNode
}

interface ContextProps {
    theme: string,
    setTheme: React.Dispatch<SetStateAction<string>>
}


export const ThemeContext = createContext<ContextProps | null> (null)

export function ThemeProvider({children}: ProviderProps) {

    const [theme, setTheme] = useState<string>("light")
    
    return(
        <ThemeContext.Provider value = {{theme, setTheme}}>
            {children}
        </ThemeContext.Provider>
    )
    

}