// Define um único horário de dose
export interface Schedule {
  id: string; // UUID ou string aleatória
  time: string; // Formato "HH:mm"
  notificationId?: string | null; // ID da notificação agendada
}

// Define a estrutura principal do medicamento (como será salvo no DB)
export interface Medication {
  id: number; // ID do banco de dados (SQLite)
  name: string;
  dosage: number;
  unit: string;
  frequency: string;
  schedules: Schedule[];
  startDate: string; // ISO String (data)
  endDate?: string | null; // Opcional
}
// Define a estrutura principal para adicionar medicamento (como será salvo no DB)
export interface MedicationPost {
  usuario_id: number; // ID do banco de dados (SQLite)
  //id: number; // ID do banco de dados (SQLite)
  nome: string;
  descricao: string;
  laboratorio: string;
  estoque: number;
  quantidade_por_dose: number;
  unidade: string;
  //frequency: string;
  horarios: Schedule[];
  data_inicio: string; // ISO String (data)
  data_termino?: string | null; // Opcional
}
// Define a estrutura principal para modificar um medicamento (como será salvo no DB)
export interface MedicationUpdate {
  usuario_id: number; // ID do banco de dados (SQLite)
  id: number; // ID do banco de dados (SQLite)
  nome: string;
  descricao: string;
  laboratorio: string;
  estoque: number;
  quantidade_por_dose: number;
  unidade: string;
  //frequency: string;
  horarios: Schedule[];
  data_inicio: string; // ISO String (data)
  data_termino?: string | null; // Opcional
}
// Define um registro do histórico
export interface HistoryLog {
  id: string;
  name: string,
  medicationId: number;
  medicationName: string;
  takenAt: string; // Timestamp ISO de quando foi marcado
  scheduledTime: string; // Horário que deveria ter tomado (ex: "10:00")
}
// Define um registro do histórico
export interface addHistoryLog {
  remedio_id: number;
  id_historico: number;
  quantidade_usada: number;

}
// Define a estrutura de um contato de emergência
export interface UserContact {
  id: string;
  name: string;
  phone: string; // Telefone do próprio usuário
  emergencyContactPhone: string; // Telefone do contato
}
// Para a lista da tela "Hoje"
export interface TodaySchedule {
  id: number; // ID do remédio
  scheduleId: string; // ID do horário
  horario_id: string; // ID do horário
  name: string;
  dosage: number;
  unit: string;
  frequency: string;
  scheduleTime: string; // "HH:mm"
  taken: boolean;
  takenAt?: string; // "HH:mm" de quando tomou
}