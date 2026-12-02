import { Moon, Sun } from 'lucide-react'
import React, { useEffect } from 'react'
import { cn } from '@/lib/utils'
const ThemeToggle = () => {


    useEffect(() => {

        const theme = (localStorage.getItem('theme') || 'dark')
        if (theme === 'dark') {
            document.documentElement.classList.add('dark')
            setIsDarkMode(true)
        } else {
            document.documentElement.classList.remove('dark')
            setIsDarkMode(false)
        }
    }, [])

    const toggleTheme = () => {
        if (isDarkMode) {
            document.documentElement.classList.remove('dark')
            localStorage.setItem('theme', 'light')
            setIsDarkMode(false)
        } else {
            localStorage.setItem('theme', 'dark')
            document.documentElement.classList.add('dark')

            setIsDarkMode(true)
        }
    }
    const [isDarkMode, setIsDarkMode] = React.useState(true)
    return (
        <button
            onClick={toggleTheme}
            className={cn(
                "flex items-center justify-center h-10 w-10 rounded-full border border-border/70 bg-background/70 text-foreground shadow-sm transition-all duration-300 hover:border-primary/60 hover:text-primary",
                "focus:outline-hidden"
            )}
            aria-label="Toggle theme"
        >
            {isDarkMode ? <Sun className='h-4 w-4 text-[#08C5EE]' /> : <Moon className='h-4 w-4 text-[#0875F5]' />}
        </button>
    )
}

export default ThemeToggle
