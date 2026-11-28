import React, { createContext, ReactNode, useContext, useMemo, useState } from 'react';
import { Paciente } from '../types/navigation';

interface PacienteContextType {
  paciente: Paciente | null;
  setPaciente: (paciente: Paciente | null) => void;
}

const PacienteContext = createContext<PacienteContextType | undefined>(undefined);

export function PacienteProvider({ children }: { children: ReactNode }) {
  const [paciente, setPaciente] = useState<Paciente | null>(null);
  const value = useMemo(() => ({ paciente, setPaciente }), [paciente]);

  return <PacienteContext.Provider value={value}>{children}</PacienteContext.Provider>;
}

export function usePaciente() {
  const context = useContext(PacienteContext);
  if (!context) {
    throw new Error('usePaciente debe usarse dentro de PacienteProvider');
  }
  return context;
}
