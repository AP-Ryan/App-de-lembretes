import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import React, { useContext } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import ButtonAdd from '../components/ButtonAdd';
import { MedicationContext } from '../contexts/MedicationContext';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Medication } from '../types/index';

type MeusRemediosNavigationProp = StackNavigationProp<RootStackParamList, 'MainTabs'>;

export default function MeusRemediosScreen() {
  const navigation = useNavigation<MeusRemediosNavigationProp>();
  const { allMeds, deleteMed } = useContext(MedicationContext);

  const handleDelete = (medId: number, medName: string) => {
    Alert.alert(
      "Excluir Remédio",
      `Tem certeza que deseja excluir ${medName}?`,
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Excluir", 
          style: "destructive",
          onPress: () => deleteMed(medId) // Chama a função do context
        }
      ]
    );
  };

  const renderItem = ({ item }: { item: Medication }) => (
    <Pressable 
      style={styles.card}
      onPress={() => navigation.navigate('AddMed', { medId: item.id })}
      accessibilityLabel={`Editar ${item.name}`}
      accessibilityHint="Pressione para ver ou alterar os detalhes deste remédio"
    >
      <View style={styles.medInfo}>
        <Text style={styles.medName}>{item.name}</Text>
        <Text style={styles.medDetails}>{item.dosage} {item.unit} | {item.frequency}</Text>
      </View>
      <Pressable 
        style={styles.deleteButton}
        onPress={() => handleDelete(item.id, item.name)}
        accessibilityLabel={`Excluir ${item.name}`}
      >
        <Text style={styles.deleteButtonText}>X</Text>
      </Pressable>
    </Pressable>
  );

  return (
    <View style={styles.container}>

      <FlatList
        data={allMeds} // Retira informações do JSON no context
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 100 }} // Espaço para o botão
        ListEmptyComponent={<Text style={styles.emptyText}>Nenhum remédio cadastrado.</Text>}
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
  
  card: { 
    padding: 20, 
    backgroundColor: '#ffffff', 
    borderRadius: 8, 
    marginBottom: 12, 
    borderWidth: 1, 
    borderColor: '#ddd',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  medInfo: { flex: 1 },
  medName: { fontSize: 22, fontFamily: 'Urbanist-Bold', },
  medDetails: { fontSize: 16, fontFamily: 'Urbanist-Regular', color: '#555', marginTop: 4 },
  deleteButton: {
    minWidth: 48,
    minHeight: 48,
    padding: 10,
    backgroundColor: '#fbe9e7',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10
  },
  deleteButtonText: {
    color: '#d32f2f',
    fontSize: 20,
    fontFamily: 'Urbanist-Bold',
  },
  emptyText: { textAlign: 'center', fontSize: 18, marginTop: 40, color: '#666' },
});