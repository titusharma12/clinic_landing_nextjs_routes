'use client'

import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { Sun, Moon, Monitor, Check } from 'lucide-react'
import { useTheme } from './ThemeProvider'


export default function ThemeToggle() {
  const { theme, setTheme, actualTheme } = useTheme()

  const items = [
    { key: 'light', label: 'Light', icon: Sun },
    { key: 'dark', label: 'Dark', icon: Moon },
    { key: 'system', label: 'System', icon: Monitor },
  ] as const

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          className="flex items-center justify-center w-10 h-10 rounded-full border 
                     bg-white dark:bg-gray-800 
                     hover:bg-gray-100 dark:hover:bg-gray-700 
                     transition-colors"
        >
          {actualTheme === 'dark' ? (
            <Moon className="h-5 w-5 text-emerald-400" />
          ) : (
            <Sun className="h-5 w-5 text-emerald-600" />
          )}
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Content
        align="end"
        sideOffset={6}
        className="min-w-[160px] rounded-lg border bg-white dark:bg-gray-900 shadow-md 
                   p-1 z-50 animate-in fade-in slide-in-from-top-1"
      >
        {items.map(({ key, label, icon: Icon }) => {
          const isActive = theme === key
          return (
            <DropdownMenu.Item
              key={key}
              onClick={() => setTheme(key)}
              className={`flex items-center justify-between px-3 py-2 rounded-md cursor-pointer 
                          transition-colors ${
                            isActive
                              ? 'bg-emerald-100 dark:bg-emerald-800 text-emerald-700 dark:text-emerald-300'
                              : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                          }`}
            >
              <div className="flex items-center">
                <Icon className="mr-2 h-4 w-4" />
                {label}
              </div>
              {isActive && <Check className="h-4 w-4 text-emerald-500 dark:text-emerald-300" />}
            </DropdownMenu.Item>
          )
        })}
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  )
}
