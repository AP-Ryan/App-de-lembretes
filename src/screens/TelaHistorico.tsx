import React, { useContext } from 'react';
import { SectionList, StyleSheet, Text, View } from 'react-native';
import ButtonAdd from '../components/ButtonAdd';
import { MedicationContext } from '../contexts/MedicationContext';
import { HistoryLog, Medication } from '../types';

// Função para agrupar o histórico
const groupHistory = (history: HistoryLog[], meds: Medication[]) => {
  const grouped = meds.map(med => ({
    title: med.name,
    details: `${med.dosage} ${med.unit} | ${med.frequency}`,
    data: history
      .filter(log => log.medicationName === med.name)
      .sort((a, b) => new Date(b.takenAt).getTime() - new Date(a.takenAt).getTime()),
  }));
  return grouped.filter(g => g.data.length > 0);
};

export default function HistoricoScreen() {
  const { history, allMeds } = useContext(MedicationContext);
  const sections = groupHistory(history, allMeds);
  console.log('sections',sections)

  return (
    <View style={styles.container}>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderSectionHeader={({ section: { title, details } }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{title}</Text>
            <Text style={styles.sectionDetails}>{details}</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemSchedule}>Agendado para: {item.scheduledTime}</Text>
            <Text style={styles.itemTaken}>
              Tomado às: {new Date(item.takenAt).toLocaleTimeString('pt-BR')}
            </Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>Nenhum histórico encontrado.</Text>}
        
        contentContainerStyle={{ paddingBottom: 100 }}
      />

          {/* Botão Flutuante para Adicionar Remédio */}
          <ButtonAdd />

    </View>
  );
}

// Estilos
const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  
  sectionHeader: {
    padding: 12,
    backgroundColor: '#e0e0e0',
    marginTop: 16,
    borderTopRightRadius: 8,
    borderTopLeftRadius: 8,
  },
  sectionTitle: { fontSize: 22, fontFamily: 'Urbanist-Bold', },
  sectionDetails: { fontSize: 16, fontFamily: 'Urbanist-Regular', color: '#444' },
  item: {
    padding: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  itemSchedule: { fontSize: 16, fontFamily: 'Urbanist-Regular', },
  itemTaken: { fontSize: 16, fontFamily: 'Urbanist-Bold', color: 'green' },
  emptyText: { textAlign: 'center', fontSize: 18, fontFamily: 'Urbanist-Regular', marginTop: 40, color: '#666' }
});