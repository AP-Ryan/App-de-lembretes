import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import React, { useContext } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import ButtonAdd from '../components/ButtonAdd';
import { MedicationContext } from '../contexts/MedicationContext';
import { UserContext } from '../contexts/UserContext';
import { RootStackParamList } from '../navigation/AppNavigator';

import { TodaySchedule } from '../types/index';

type HojeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'MainTabs'>;

export default function HojeScreen() {
  const navigation = useNavigation<HojeScreenNavigationProp>();
  const { todayMeds, markAsTaken, getNextMedication } = useContext(MedicationContext);
  const { userInfo } = useContext(UserContext); // userInfo ainda é usado (indiretamente pelo navigator)

  const proximoRemedio = getNextMedication();

  // Função chamada ao marcar como tomado
  const handleMarkAsTaken = (medId: number, scheduleId: string, medName: string, item:any) => {
    Alert.alert(
      "Confirmar",
      `Você tomou ${medName}?`,
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Sim, tomei", 
          onPress: () => {
          //alert(JSON.stringify(item ))

          markAsTaken(medId, scheduleId); 
          }
        }
      ],
    );
  };

  // Renderiza cada item da lista
const renderItem = ({ item }: { item: TodaySchedule }) => (
    <View style={styles.card}>
      <Text style={styles.medName}>{item.name}</Text>
      <Text style={styles.medDetails}>{item.dosage} {item.unit} | {item.frequency}</Text>
      <Text style={styles.medTime}>{item.scheduleTime}</Text>
      
      {item.taken ? (
        <Text style={styles.medTaken}>Tomado às {item.takenAt}</Text>
      ) : (
        <Pressable 
          style={[styles.button, styles.buttonMark]}
          onPress={() => handleMarkAsTaken(item.id, item.horario_id, item.name, item)}
          accessibilityLabel={`Marcar ${item.name} como tomado`}
          accessibilityHint="Pressione para confirmar que tomou este remédio"
        >
          <Text style={styles.buttonText}>Marcar como tomado ✓</Text>
        </Pressable>
      )}
    </View>
  );

  return (
    <View style={styles.container}>

      {/* Seção Próximo Remédio */}
      {proximoRemedio && (
        <View style={styles.nextMedContainer}>
          <Text style={styles.nextMedTitle}>Próximo Remédio:</Text>
          <Text style={styles.nextMedName}>{proximoRemedio.name}</Text>
          <Text style={styles.nextMedDetails}>
            {proximoRemedio.dosage} {proximoRemedio.unit} | {proximoRemedio.scheduleTime}
          </Text>
        </View>
      )}

      {/* Lista de remédios de Hoje */}
      <FlatList
        data={todayMeds}
        renderItem={renderItem}
        keyExtractor={(item) => item.scheduleId}
        contentContainerStyle={{ paddingBottom: 100 }} // Dando espaço para o botão flutuante
        ListEmptyComponent={<Text style={styles.emptyText}>Nenhum remédio para hoje.</Text>}
      />

      {/* Botão Flutuante para Adicionar Remédio */}
      <ButtonAdd />

    </View>
  );
}

// Estilos
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 16,
    backgroundColor: '#f5f5f5' 
  },
  
  // Estilos da lista
  nextMedContainer: { padding: 16, backgroundColor: '#e0f7fa', borderRadius: 8, marginBottom: 16 },
  nextMedTitle: { fontSize: 18, fontFamily: 'Urbanist-Bold', },
  nextMedName: { fontSize: 22, fontFamily: 'Urbanist-Bold', color: '#004d40' },
  nextMedDetails: { fontFamily: 'Urbanist-Regular', fontSize: 16 },
  card: { padding: 20, backgroundColor: '#ffffff', borderRadius: 8, marginBottom: 12, borderWidth: 1, borderColor: '#ddd' },
  medName: { fontSize: 20, fontFamily: 'Urbanist-Bold', },
  medDetails: { fontSize: 16, fontFamily: 'Urbanist-Regular', color: '#555', marginVertical: 4 },
  medTime: { fontSize: 18, fontFamily: 'Urbanist-Bold', color: '#333' },
  medTaken: { fontSize: 16, fontFamily: 'Urbanist-Regular-Italic', color: 'green', marginTop: 10 },
  emptyText: { textAlign: 'center', fontSize: 18, marginTop: 40, color: '#666' },

  // Estilos de Botão
  button: { minHeight: 48, justifyContent: 'center', alignItems: 'center', borderRadius: 8, paddingHorizontal: 20, marginTop: 10 },
  buttonMark: { backgroundColor: '#007bff' },
  buttonText: { color: '#ffffffff', fontSize: 22, fontFamily: 'Urbanist-Bold', },
});