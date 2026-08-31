import React, { createContext, useContext, useState, useEffect } from 'react';

export type ThemePreset = 'emerald' | 'navy' | 'crimson' | 'royal';

export interface ThemeConfig {
  id: ThemePreset;
  name: string;
  badge: string;
  description: string;
  previewColors: {
    primary: string;
    accent: string;
    dark: string;
    bg: string;
  };
}

export const THEME_PRESETS: ThemeConfig[] = [
  {
    id: 'emerald',
    name: 'Vibrant Emerald & Sun Gold',
    badge: 'Modern Agri Precision',
    description: 'Crisp emerald green, rich sun gold, modern slate header, and clean porcelain canvas.',
    previewColors: {
      primary: '#059669',
      accent: '#F59E0B',
      dark: '#0F172A',
      bg: '#F8FAFC',
    }
  },
  {
    id: 'navy',
    name: 'Machinery Navy & Bold Orange',
    badge: 'Heavy Engineering',
    description: 'High-power industrial deep navy, energetic machinery orange, and clean cool slate.',
    previewColors: {
      primary: '#0284C7',
      accent: '#EA580C',
      dark: '#0B132B',
      bg: '#F8FAFC',
    }
  },
  {
    id: 'crimson',
    name: 'Power Crimson & Solar Gold',
    badge: 'Classic Harvester Power',
    description: 'Bold iconic harvester red, warm solar gold, carbon black, and crisp light background.',
    previewColors: {
      primary: '#DC2626',
      accent: '#EAB308',
      dark: '#18181B',
      bg: '#FAFAFA',
    }
  },
  {
    id: 'royal',
    name: 'Deep Pine & Polished Gold',
    badge: 'Agricultural Heritage',
    description: 'Rich royal pine green, warm polished gold, midnight forest slate, and pristine light canvas.',
    previewColors: {
      primary: '#065F46',
      accent: '#D97706',
      dark: '#042F2E',
      bg: '#F0FDF4',
    }
  }
];

interface ThemeContextType {
  theme: ThemePreset;
  setTheme: (theme: ThemePreset) => void;
  currentThemeConfig: ThemeConfig;
  themesList: ThemeConfig[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    // Ensure clean state locked to Emerald & Sun Gold
    localStorage.removeItem('pas_theme_preset');
    const root = document.documentElement;
    root.setAttribute('data-theme', 'emerald');
  }, []);

  const currentThemeConfig = THEME_PRESETS[0]; // Vibrant Emerald & Sun Gold

  return (
    <ThemeContext.Provider
      value={{
        theme: 'emerald',
        setTheme: () => {},
        currentThemeConfig,
        themesList: [THEME_PRESETS[0]],
      }}
    >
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
