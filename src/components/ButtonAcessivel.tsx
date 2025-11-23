import React from 'react';
import { Pressable, PressableProps, StyleSheet, Text } from 'react-native';
import { Colors } from '../constants/Colors';

interface ButtonProps extends PressableProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'danger';
}

export default function ButtonAcessivel({ title, variant = 'primary', ...props }: ButtonProps) {
  
  const buttonStyle = [
    styles.container,
    variant === 'primary' && styles.primary,
    variant === 'secondary' && styles.secondary,
    variant === 'danger' && styles.danger,
    props.disabled && styles.disabled,
  ];
  
  return (
    <Pressable 
      style={buttonStyle}
      role="button"
      accessibilityLabel={title}
      {...props}
    >
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 52,
    minWidth: 52,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    paddingHorizontal: 20,
    marginVertical: 8,
  },
  primary: {
    backgroundColor: Colors.primary,
  },
  secondary: {
    backgroundColor: Colors.secondary,
  },
  danger: {
    backgroundColor: Colors.error,
  },
  disabled: {
    backgroundColor: Colors.disabled,
  },
  text: {
    color: Colors.white,
    fontSize: 18,
    fontFamily: 'Urbanist-Bold',
  },
});