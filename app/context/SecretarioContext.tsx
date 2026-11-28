import React, { createContext, ReactNode, useContext, useMemo } from 'react';
import { useStoredState } from '../hooks/useStoredState';

interface SecretarioContextType {
  nombre: string;
  setNombre: (nombre: string) => void;
  isReady: boolean;
}

const SecretarioContext = createContext<SecretarioContextType | undefined>(undefined);

export function SecretarioProvider({ children }: { children: ReactNode }) {
  const [nombre, setNombre, isReady] = useStoredState('@meditrack:secretario', '');
  const value = useMemo(
    () => ({ nombre, setNombre, isReady }),
    [nombre, setNombre, isReady]
  );

  return <SecretarioContext.Provider value={value}>{children}</SecretarioContext.Provider>;
}

export function useSecretario() {
  const context = useContext(SecretarioContext);
  if (!context) {
    throw new Error('useSecretario debe usarse dentro de SecretarioProvider');
  }
  return context;
}
