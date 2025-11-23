import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RootStackParamList } from '../navigation/AppNavigator';

type HeaderNavigationProp = StackNavigationProp<RootStackParamList, 'MainTabs'>;

export default function HeaderCustomizado() {
  const navigation = useNavigation<HeaderNavigationProp>();
  
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + 10 }]}>
      
      {/*Título*/}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>
          {'Aplicativo de Lembretes'}
        </Text>
      </View>

      {/* O Botão Minhas Informações */}
      <Pressable 
        style={styles.rightButton} 
        onPress={() => navigation.navigate('Info')}
      >
        <Image
          style={styles.rightImage}
          source={require('../assets/images/WhatsApp.png')}
          accessibilityLabel="Minhas Informações"
        />
        <Text style={styles.rightText}>Minhas Informações</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 100,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 16,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontFamily: 'Urbanist-Bold',
    fontSize: 20,
  },
  rightButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 10,
  },
  rightImage: {
    width: 24,
    height: 24,
  },
  rightText: {
    fontSize: 18,
    fontFamily: 'Urbanist-Bold',
  }
});