import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { createNativeStackNavigator, NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { StyleSheet } from 'react-native';

// Importação das Telas
import HeaderCustomizado from '../components/HeaderCustomizado';
import { HistoryIcon, HomeIcon, ListIcon } from '../components/Icons';
import AddMedScreen from '../screens/TelaAddRemedio';
import HistoricoScreen from '../screens/TelaHistorico';
import HojeScreen from '../screens/TelaHoje';
import InfoScreen from '../screens/TelaInfo';
import MeusRemediosScreen from '../screens/TelaMeusRemedios';

// Tipos das rotas
export type TabParamList = {
  Hoje: undefined;
  MeusRemedios: undefined;
  Historico: undefined;
};

export type RootStackParamList = {
  MainTabs: undefined; // Rota para as abas
  AddMed: { medId?: number }; // Modal para Adicionar ou Editar
  Info: undefined; // Modal para Minhas Informações
};

const Tab = createMaterialTopTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

type RootStackNavProp = NativeStackNavigationProp<RootStackParamList, 'MainTabs'>;

function TabNavigator() {
  return (
    <Tab.Navigator 
screenOptions={{
        tabBarActiveTintColor: '#007bff', // Cor da aba ativa
        tabBarInactiveTintColor: '#666', // Cor inativa
        tabBarLabelStyle: { fontSize: 14, fontWeight: 'bold' },
        tabBarIndicatorStyle: { backgroundColor: '#007bff', height: 3 }, // Linha inferior
        tabBarStyle: { backgroundColor: '#ffffff' }, // Fundo da barra de abas
      }}
    >
      <Tab.Screen 
        name="Hoje" 
        component={HojeScreen} 
        options={{ title: 'Hoje', tabBarIcon: ({color}) => <HomeIcon color={color} /> }} 
      />
      <Tab.Screen 
        name="MeusRemedios" 
        component={MeusRemediosScreen} 
        options={{ title: 'Meus Remédios', tabBarIcon: ({color}) => <ListIcon color={color} /> }} 
      />
      <Tab.Screen 
        name="Historico" 
        component={HistoricoScreen} 
        options={{ title: 'Histórico', tabBarIcon: ({color}) => <HistoryIcon color={color} /> }} 
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {

  return (
      <Stack.Navigator>
      <Stack.Screen 
        name="MainTabs" 
        component={TabNavigator} 
        
      options={{
          header: () => <HeaderCustomizado />, 
        }} 
      />
    
      <Stack.Screen 
        name="AddMed" 
        component={AddMedScreen}
        options={{ presentation: 'modal', headerShown: false }} 
      />
      <Stack.Screen 
        name="Info" 
        component={InfoScreen}
        options={{ presentation: 'modal', headerShown: false }} 
      />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
infoLink: { fontSize: 16, color: '#005a9c', fontFamily: 'Urbanist-Bold', },
header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 },
ViewImage: {flexDirection: 'row', alignItems: 'center', justifyContent: 'center', },
titulo: {fontFamily: 'Urbanist-Bold',
    fontSize: 22,
  },
});