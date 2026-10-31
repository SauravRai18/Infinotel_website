import React, { createContext, useContext, useState, useEffect } from 'react';

export type ThemeMode = 'dark' | 'light';

interface ThemeContextType {
  theme: ThemeMode;
  themeName: 'Deep Navy';
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Clean Light mode is disabled for now — locked to signature Deep Navy (dark)
  const [theme] = useState<ThemeMode>('dark');

  const setTheme = (_newTheme: ThemeMode) => {
    // Light mode is currently disabled
  };

  const toggleTheme = () => {
    // Light mode is currently disabled
  };

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light');
    root.classList.add('dark');
    root.style.colorScheme = 'dark';

    try {
      localStorage.setItem('infinotel-theme', 'dark');
    } catch {
      // ignore storage errors
    }

    // Update browser theme-color meta tag to signature deep navy
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', '#0B1F5C');
    }
  }, []);

  const themeName: 'Deep Navy' = 'Deep Navy';

  return (
    <ThemeContext.Provider value={{ theme, themeName, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
