import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ThemeMode = 'light' | 'dark';

interface ThemeContextType {
    mode: ThemeMode;
    isDark: boolean;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [mode, setMode] = useState<ThemeMode>('dark');

    useEffect(() => {
        AsyncStorage.getItem('themeMode').then(saved => {
            if (saved === 'light' || saved === 'dark') setMode(saved);
        });
    }, []);

    const toggleTheme = async () => {
        const next = mode === 'dark' ? 'light' : 'dark';
        setMode(next);
        await AsyncStorage.setItem('themeMode', next);
    };

    return (
        <ThemeContext.Provider value={{ mode, isDark: mode === 'dark', toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) throw new Error('useTheme must be used within ThemeProvider');
    return context;
};
