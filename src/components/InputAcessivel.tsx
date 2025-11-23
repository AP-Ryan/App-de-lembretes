import React from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { Colors } from '../constants/Colors';

interface InputProps extends TextInputProps {
  label: string;
}

export default function InputAcessivel({ label, ...props }: InputProps) {
  return (
    <View style={styles.container}>
      <Text 
        style={styles.label}
        // vincula o label ao input para leitores de tela
        nativeID={`label-${label}`} 
      >
        {label}
      </Text>
      <TextInput
        style={styles.input}
        placeholderTextColor={Colors.textSecondary}
        accessibilityLabel={label}
        accessibilityHint={props.placeholder}
        accessibilityLabelledBy={`label-${label}`}
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    width: '100%',
  },
  label: {
    fontSize: 18,
    fontFamily: 'Urbanist-Bold',
    color: Colors.text,
    marginBottom: 8,
  },
  input: {
    fontFamily: 'Urbanist-Regular',
    fontSize: 18,
    borderWidth: 1,
    borderColor: '#aaa',
    backgroundColor: Colors.background,
    padding: 12,
    borderRadius: 8,
    minHeight: 48,
  },
});