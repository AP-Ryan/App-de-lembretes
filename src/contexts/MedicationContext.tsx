import React, { createContext, useEffect, useState } from 'react';
import { addHistoryLog, HistoryLog, Medication, MedicationPost, MedicationUpdate, TodaySchedule } from '../types';
import { getAllHistory, getTodaySchedules, getUserMeds } from '../utils/DateUtils';

// Importa os dados estáticos

interface MedicationContextData {
  allMeds: Medication[];
  history: HistoryLog[];
  todayMeds: TodaySchedule[];
  isLoading: boolean;
  addMed: (med: Omit<MedicationPost, 'id'>) => Promise<void>;
  editMed: (med: MedicationUpdate) => Promise<void>;
  deleteMed: (id: number) => Promise<void>;
  markAsTaken: (medId: number, scheduleId: string) => Promise<void>;
  getMedById: (id: number) => Medication | undefined;
  getNextMedication: () => TodaySchedule | undefined;
}

export const MedicationContext = createContext<MedicationContextData>({} as MedicationContextData);

export const MedicationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Estado local, inicializado com os dados do JSON
  const [allMeds, setAllMeds] = useState<Medication[]>([])//(MOCK_MEDS as Medication[]);
  const [history, setHistory] = useState<HistoryLog[]>([]);

  const [isLoading, setIsLoading] = useState(false);

  // Memoriza a lista de remédios de "Hoje"
  const [todayMeds, setTodayMeds] = useState<TodaySchedule[]>([]);

  useEffect(() => {
    let isMounted = true;

    const loadAllMeds = async () => {
      const result = await getUserMeds();
      if (isMounted) setAllMeds(result);
    };

    loadAllMeds();

    return () => { isMounted = false; };
  }, []); // executa apenas 1 vez

  useEffect(() => {
    if (allMeds.length === 0) return;

    let isMounted = true;

    const loadTodaySchedules = async () => {
      const result = await getTodaySchedules();
      if (isMounted) setTodayMeds(result);
    };

    loadTodaySchedules();

    return () => { isMounted = false; };
  }, [allMeds]); // executa só quando allMeds mudar

  useEffect(() => {
    if (allMeds.length === 0) return;
    let isMounted = true;

    const loadHistory = async () => {
      const result = await getAllHistory();
      console.log('historico', result);
      if (isMounted) setHistory(result);
    };

    loadHistory();

    return () => { isMounted = false; };
  }, [allMeds.length]);



  // Adiciona um remédio (apenas no estado local)
  const addMed = async (medData: Omit<MedicationPost, 'id'>) => {
    console.log("Adicionando (simulado):", medData.nome);
    const newId = Math.floor(Math.random() * 10000); // Gera um ID
    const newMed = { ...medData, id: newId };

    console.log(newMed, typeof (newMed));
    const response = await fetch(`http://192.168.0.115:3000/remedios/inserir`, {
      method: "POST",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newMed)
    });
    const responseJson = await response.json();

    const newMedAtt: Medication = {
      id: responseJson.data.id, // ID do banco de dados (SQLite)
      name: newMed.nome,
      dosage: newMed.quantidade_por_dose,
      unit: newMed.unidade,
      frequency: '1',
      schedules: newMed.horarios,
      startDate: newMed.data_inicio, // ISO String (data)
      endDate: newMed.data_termino // Opcional
    }

    setAllMeds(prev => [...prev, newMedAtt]);
  };

  // Edita um remédio (apenas no estado local)
  const editMed = async (med: MedicationUpdate) => {
    const response = await fetch(`http://192.168.0.115:3000/remedios/atualizar`, {
      method: "PUT",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(med)
    });
    /*     console.log("Editando (simulado):", med.nome);
        setAllMeds(prev => prev.map(m => m.id === med.id ? med : m)); */
  };

  // Deleta um remédio (apenas no estado local)
  const deleteMed = async (id: number) => {
    console.log("Deletando (simulado):", id);
    const response = await fetch(`http://192.168.0.115:3000/remedios/deletar`, {
      method: "DELETE",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ "id": id })
    });
    setAllMeds(prev => prev.filter(m => m.id !== id));
    // Também remove do histórico local para não dar erro
    setHistory(prev => prev.filter(h => h.medicationId !== id));
  };

  // Marca como tomado (apenas no estado local)
  /**
 * Marca um medicamento como tomado e registra a ocorrência no histórico.
 *
 * @async
 * @function markAsTaken
 * @param {number} medId - O ID do medicamento que foi tomado.
 * @param {string} scheduleId - O ID do horário programado para o medicamento.
 *
 * @description
 * A função busca o medicamento e o horário correspondente dentro da lista `allMeds`.
 * Caso ambos existam, cria um registro contendo:
 *  - ID do medicamento
 *  - nome do medicamento
 *  - horário agendado
 *  - horário real em que foi tomado
 *
 * Em seguida, gera um ID para o registro e o adiciona ao estado `history`.
 *
 * @returns {void} Não retorna nada. Apenas atualiza o histórico.
 */
  const markAsTaken = async (medId: number, scheduleId: string) => {

    const med = allMeds.find(m => m.id === medId);
    const schedule = med?.schedules.find(s => s.id === scheduleId);
    alert(JSON.stringify(allMeds))
    if (!med || !schedule) return;

    const log: Omit<addHistoryLog, 'id'> = {
      remedio_id: med.id,
      id_historico: parseInt(scheduleId),
      quantidade_usada: 1
    };

    const response = await fetch(`http://192.168.0.115:3000/historicos/inserir`, {
      method: "POST",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(log)
    });
    console.log(response)
    //const newId = Math.floor(Math.random() * 10000); // ID
    //setHistory(prev => [...prev, { ...log, id: newId }]);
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