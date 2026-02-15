import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserPreferences, DemographicProfile, Language } from '../types/user';

interface UserContextType {
  preferences: UserPreferences;
  updateDemographic: (demographic: DemographicProfile) => void;
  updateLanguage: (language: Language) => void;
  toggleShortMode: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [preferences, setPreferences] = useState<UserPreferences>(() => {
    const saved = localStorage.getItem('userPreferences');
    return saved ? JSON.parse(saved) : {
      demographic: null,
      language: 'english' as Language,
      shortMode: false
    };
  });

  useEffect(() => {
    localStorage.setItem('userPreferences', JSON.stringify(preferences));
  }, [preferences]);

  const updateDemographic = (demographic: DemographicProfile) => {
    setPreferences(prev => ({ ...prev, demographic }));
  };

  const updateLanguage = (language: Language) => {
    setPreferences(prev => ({ ...prev, language }));
  };

  const toggleShortMode = () => {
    setPreferences(prev => ({ ...prev, shortMode: !prev.shortMode }));
  };

  return (
    <UserContext.Provider value={{ preferences, updateDemographic, updateLanguage, toggleShortMode }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
}
