import React, { createContext, useMemo, useState } from 'react';
import { HistoryLog, Medication, TodaySchedule } from '../types';
import { getTodaySchedules } from '../utils/DateUtils';

// Importa os dados estáticos
import MOCK_MEDS from '../data/mock-data.json';

interface MedicationContextData {
  allMeds: Medication[];
  history: HistoryLog[];
  todayMeds: TodaySchedule[];
  isLoading: boolean;
  addMed: (med: Omit<Medication, 'id'>) => Promise<void>;
  editMed: (med: Medication) => Promise<void>;
  deleteMed: (id: number) => Promise<void>;
  markAsTaken: (medId: number, scheduleId: string) => Promise<void>;
  getMedById: (id: number) => Medication | undefined;
  getNextMedication: () => TodaySchedule | undefined;
}

export const MedicationContext = createContext<MedicationContextData>({} as MedicationContextData);

export const MedicationProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  // Estado local, inicializado com os dados do JSON
  const [allMeds, setAllMeds] = useState<Medication[]>(MOCK_MEDS as Medication[]);
  const [history, setHistory] = useState<HistoryLog[]>([]);
  
  const [isLoading, setIsLoading] = useState(false);

  // Memoriza a lista de remédios de "Hoje"
  const todayMeds: TodaySchedule[] = useMemo(() => {
    return getTodaySchedules(allMeds, history);
  }, [allMeds, history]);

  // Adiciona um remédio (apenas no estado local)
  const addMed = async (medData: Omit<Medication, 'id'>) => {
    console.log("Adicionando (simulado):", medData.name);
    const newId = Math.floor(Math.random() * 10000); // Gera um ID
    const newMed = { ...medData, id: newId };
    setAllMeds(prev => [...prev, newMed]);
  };

  // Edita um remédio (apenas no estado local)
  const editMed = async (med: Medication) => {
    console.log("Editando (simulado):", med.name);
    setAllMeds(prev => prev.map(m => m.id === med.id ? med : m));
  };

  // Deleta um remédio (apenas no estado local)
  const deleteMed = async (id: number) => {
    console.log("Deletando (simulado):", id);
    setAllMeds(prev => prev.filter(m => m.id !== id));
    // Também remove do histórico local para não dar erro
    setHistory(prev => prev.filter(h => h.medicationId !== id));
  };

  // Marca como tomado (apenas no estado local)
  const markAsTaken = async (medId: number, scheduleId: string) => {
    const med = allMeds.find(m => m.id === medId);
    const schedule = med?.schedules.find(s => s.id === scheduleId);
    
    if (!med || !schedule) return;

    const log: Omit<HistoryLog, 'id'> = {
      medicationId: med.id,
      medicationName: med.name,
      takenAt: new Date().toISOString(),
      scheduledTime: schedule.time,
    };
    
    const newId = Math.floor(Math.random() * 10000); // ID
    setHistory(prev => [...prev, { ...log, id: newId }]);
  };
  
  const getMedById = (id: number) => allMeds.find(m => m.id === id);

  const getNextMedication = () => {
    return todayMeds.find(med => !med.taken); // Retorna o primeiro não tomado
  };

  return (
    <MedicationContext.Provider value={{
      allMeds,
      history,
      todayMeds,
      isLoading,
      addMed,
      editMed,
      deleteMed,
      markAsTaken,
      getMedById,
      getNextMedication
    }}>
      {children}
    </MedicationContext.Provider>
  );
};