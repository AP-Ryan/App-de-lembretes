import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import React from 'react';
import { Image, Pressable, StyleSheet, Text } from 'react-native';
import { RootStackParamList } from '../navigation/AppNavigator'; // Importe seus tipos de navegação

type AddButtonNavigationProp = StackNavigationProp<RootStackParamList, 'MainTabs'>;

export default function FloatingAddButton() {
  const navigation = useNavigation<AddButtonNavigationProp>();

  const handlePress = () => {
    navigation.navigate('AddMed', {});
  };

  return (
      <Pressable 
        style={[styles.button, styles.buttonAdd]}
        onPress={() => navigation.navigate('AddMed', {})}
        accessibilityLabel="Adicionar novo remédio">
        <Image
          source={require('../assets/images/plus.png')}
          accessibilityLabel="Circulo verde com sinal de mais branco dentro"
          />
        <Text style={styles.buttonAddText}>
          Adicionar Remédio
        </Text>
      </Pressable>
  );
}

const styles = StyleSheet.create({
   // Botão Adicionar
  button: { minHeight: 48, justifyContent: 'center', alignItems: 'center', borderRadius: 8, paddingHorizontal: 20, marginTop: 10 },
  buttonText: { color: '#ffffffff', fontSize: 24, fontFamily: 'Urbanist-Bold', }, // Estilo não usado aqui, mas mantido
  buttonAddText: { color: '#ffffffff', fontSize: 32, fontFamily: 'Urbanist-Regular', },
  buttonAdd: { 
    position: 'absolute', 
    bottom: 20, 
    left: 20, 
    right: 20,
    borderRadius: 10,
    backgroundColor: '#016e0bff',
    borderStyle: 'solid',
    borderColor: '#035f0bff',
    borderWidth: 2,
    minHeight: 60,
    flexDirection: 'row',
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 8,
  },
});