import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { SiteConfig, Service, BlogPost } from '../types';
import { DEFAULT_CONFIG } from '../constants';

interface SiteContextType {
  config: SiteConfig;
  updateConfig: (newConfig: SiteConfig) => void;
  updateTheme: (primary: string, secondary: string, font: string) => void;
  resetToDefault: () => void;
}

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export const SiteProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<SiteConfig>(() => {
    const saved = localStorage.getItem('vijay_electronics_config');
    return saved ? JSON.parse(saved) : DEFAULT_CONFIG;
  });

  useEffect(() => {
    localStorage.setItem('vijay_electronics_config', JSON.stringify(config));
    // Update CSS variables for theme
    document.documentElement.style.setProperty('--color-primary', config.primaryColor);
    document.documentElement.style.setProperty('--color-secondary', config.secondaryColor);
    document.documentElement.style.setProperty('--font-family', config.fontFamily);
    document.title = config.seo.metaTitle;
  }, [config]);

  const updateConfig = (newConfig: SiteConfig) => {
    setConfig(newConfig);
  };

  const updateTheme = (primary: string, secondary: string, font: string) => {
    setConfig(prev => ({
      ...prev,
      primaryColor: primary,
      secondaryColor: secondary,
      fontFamily: font
    }));
  };

  const resetToDefault = () => {
    setConfig(DEFAULT_CONFIG);
  };

  return (
    <SiteContext.Provider value={{ config, updateConfig, updateTheme, resetToDefault }}>
      {children}
    </SiteContext.Provider>
  );
};

export const useSite = () => {
  const context = useContext(SiteContext);
  if (!context) {
    throw new Error("useSite must be used within a SiteProvider");
  }
  return context;
};