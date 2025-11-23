import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useEffect, useState } from 'react';
import { StorageKeys } from '../constants/StorageKeys';
import { UserContact } from '../types';

interface UserContextData {
  userInfo: UserContact | null;
  isLoading: boolean;
  saveUserInfo: (info: UserContact) => Promise<void>;
}

export const UserContext = createContext<UserContextData>({} as UserContextData);

export const UserProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [userInfo, setUserInfo] = useState<UserContact | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Carrega as informações do usuário do AsyncStorage
  useEffect(() => {
    async function loadUser() {
      try {
        const jsonValue = await AsyncStorage.getItem(StorageKeys.USER_INFO);
        if (jsonValue) {
          setUserInfo(JSON.parse(jsonValue));
        }
      } catch (e) {
        console.error("Erro ao carregar dados do usuário", e);
      } finally {
        setIsLoading(false);
      }
    }
    loadUser();
  }, []);

  // Salva as informações do usuário
  const saveUserInfo = async (info: UserContact) => {
    try {
      const jsonValue = JSON.stringify(info);
      await AsyncStorage.setItem(StorageKeys.USER_INFO, jsonValue);
      setUserInfo(info);
    } catch (e) {
      console.error("Erro ao salvar dados do usuário", e);
    }
  };

  return (
    <UserContext.Provider value={{ userInfo, isLoading, saveUserInfo }}>
      {!isLoading && children}
    </UserContext.Provider>
  );
};