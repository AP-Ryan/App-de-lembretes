import { HistoryLog, Medication, TodaySchedule } from '../types';

/**
 * Retorna o dia de hoje no formato 'YYYY-MM-DD'
 */
export const getTodayDateString = () => {
  return new Date().toISOString().split('T')[0];
};

/**
 * Converte um timestamp ISO para 'HH:mm'
 */
export const formatTime = (isoString: string) => {
  const date = new Date(isoString);
  return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
};

/**
 * Verifica se um horário ('HH:mm') já passou hoje.
 */
export const hasTimePassed = (time: string) => {
  const [hours, minutes] = time.split(':').map(Number);
  const now = new Date();
  const scheduleTime = new Date();
  scheduleTime.setHours(hours, minutes, 0, 0);
  return now > scheduleTime;
};

/**
 * Lógica principal para montar a lista da tela "Hoje"
 */
export const getTodaySchedules = (
  allMeds: Medication[], 
  history: HistoryLog[]
): TodaySchedule[] => {
  const todaySchedules: TodaySchedule[] = [];
  const todayStr = getTodayDateString();

  // Encontra os remédios que estão ativos hoje
  const activeMeds = allMeds.filter(med => {
    const startDate = med.startDate.split('T')[0];
    const endDate = med.endDate ? med.endDate.split('T')[0] : null;
    
    const isAfterStart = todayStr >= startDate;
    const isBeforeEnd = !endDate || todayStr <= endDate;
    
    return isAfterStart && isBeforeEnd;
  });

  // Filtra o histórico de hoje
  const todayHistory = history.filter(log => log.takenAt.startsWith(todayStr));

  // Monta a lista de horários de hoje
  for (const med of activeMeds) {
    for (const schedule of med.schedules) {
      
      // Verifica se este horário específico já foi tomado hoje
      const historyEntry = todayHistory.find(
        log => log.medicationId === med.id && log.scheduledTime === schedule.time
      );
      
      todaySchedules.push({
        id: med.id,
        scheduleId: schedule.id,
        name: med.name,
        dosage: med.dosage,
        unit: med.unit,
        frequency: med.frequency,
        scheduleTime: schedule.time,
        taken: !!historyEntry, // Se existe no histórico, foi tomado
        takenAt: historyEntry ? formatTime(historyEntry.takenAt) : undefined,
      });
    }
  }

  // Ordena a lista por horário
  return todaySchedules.sort((a, b) => {
    return a.scheduleTime.localeCompare(b.scheduleTime);
  });
};