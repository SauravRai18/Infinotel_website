import React from 'react';

interface ThemeSwitcherProps {
  variant?: 'compact' | 'expanded';
  className?: string;
}

/**
 * Clean Light Mode is disabled for now.
 * ThemeSwitcher returns null so the theme toggle is hidden from the UI.
 */
export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = () => {
  return null;
};
