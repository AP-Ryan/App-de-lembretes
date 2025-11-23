import { useNavigation } from '@react-navigation/native';
import React, { useContext, useEffect, useState } from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { UserContext } from '../contexts/UserContext';

export default function InfoScreen() {
  const navigation = useNavigation();
  const { userInfo, saveUserInfo } = useContext(UserContext);

  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [contatoEmergencia, setContatoEmergencia] = useState('');

  useEffect(() => {
    if (userInfo) {
      setNome(userInfo.name);
      setTelefone(userInfo.phone);
      setContatoEmergencia(userInfo.emergencyContactPhone);
    }
  }, [userInfo]);

  const handleSave = () => {
    if (!nome) {
      Alert.alert("Erro", "O nome é obrigatório.");
      return;
    }
    
    saveUserInfo({
      id: userInfo?.id || '1',
      name: nome,
      phone: telefone,
      emergencyContactPhone: contatoEmergencia,
    });
    
    Alert.alert("Sucesso", "Informações salvas!");
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.title}>Informações de Contato</Text>
          <Pressable onPress={() => navigation.goBack()}>
            <Text style={styles.backButton}>Voltar</Text>
          </Pressable>
        </View>

        <Text style={styles.label}>Nome:</Text>
        <TextInput 
          style={styles.input} 
          value={nome} 
          onChangeText={setNome}
          placeholder="Ex: João da Silva Machado"
        />

        <Text style={styles.label}>Número de Telefone:</Text>
        <TextInput 
          style={styles.input} 
          value={telefone} 
          onChangeText={setTelefone}
          placeholder="Ex: (11) 99999-9999"
          keyboardType="phone-pad"
        />
        
        <Text style={styles.label}>Contato de Emergência:{"\n"}(Para o Whatsapp)</Text>
        <TextInput 
          style={styles.input} 
          value={contatoEmergencia} 
          onChangeText={setContatoEmergencia}
          placeholder="Ex: (22) 22222-2222"
          keyboardType="phone-pad"
        />

        <Pressable 
          style={[styles.button, styles.buttonSave]}
          onPress={handleSave}
        >
          <Image
            source={require('../assets/images/Edit.png')}
            accessibilityLabel="Ícone de lista com lápis" // texto alternativo para leitores de tela
          />
          <Text style={styles.buttonText}>Alterar Informações</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

// Estilos
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: 16 
  },
  title: { fontFamily: 'Urbanist-Bold', fontSize: 24, },
  backButton: { fontSize: 18, color: '#007bff' },
  label: { 
    fontSize: 18,
    fontFamily: 'Urbanist-Bold',
    color: '#333', 
    marginTop: 20,
    marginLeft: 16
  },
  input: {
    fontFamily: 'Urbanist-Regular',
    fontSize: 18,
    borderWidth: 1,
    borderColor: '#aaa',
    backgroundColor: '#f5f5f5',
    padding: 12,
    marginTop: 8,
    marginHorizontal: 16,
    borderRadius: 10,
    minHeight: 48,
  },
  button: { minHeight: 48, flexDirection: 'row', justifyContent: 'center', 
            alignItems: 'center', borderRadius: 8, paddingHorizontal: 20, margin: 16,
              boxShadow: '8px 8px 6px rgba(0, 0, 0, 0.2)', borderStyle: 'solid',
              borderColor: '#005ab9ff', borderWidth: 2,},
  buttonSave: { backgroundColor: '#007bff', minHeight: 60, marginTop: 30 },
  buttonText: { color: '#ffffffff', fontFamily: 'Urbanist-Bold', fontSize: 24,},
});