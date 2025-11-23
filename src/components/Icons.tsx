import React from 'react';
import { Text } from 'react-native';

interface IconProps {
  color: string;
  size?: number;
}

export const HomeIcon = ({ color }: IconProps) => <Text style={{ color, fontSize: 22 }}>📆</Text>;
export const ListIcon = ({ color }: IconProps) => <Text style={{ color, fontSize: 22 }}>💊</Text>;
export const HistoryIcon = ({ color }: IconProps) => <Text style={{ color, fontSize: 22 }}>🕓</Text>;