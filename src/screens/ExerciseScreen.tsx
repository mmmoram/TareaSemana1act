import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import * as Logic from '../logic/exercises';

type Props = NativeStackScreenProps<RootStackParamList, 'Ejercicio'>;

export default function ExerciseScreen({ route }: Props) {
  const { id, titulo } = route.params;

  const renderResultado = () => {
    switch(id) {
      case 1: return Logic.ej1();
      case 2: return Logic.ej2();
      case 3: return Logic.ej3();
      case 4: return Logic.ej4();
      case 5: return Logic.ej5();
      case 6: return Logic.ej6("Teclado");
      case 7: return Logic.ej7();
      case 8: return Logic.ej8("Laptop", 1200, "Tecnología");
      case 9: return Logic.ej9();
      case 10: return Logic.ej10();
      default: return "No implementado";
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{titulo}</Text>
      <View style={styles.resultBox}>
        <Text style={styles.resultText}>{renderResultado()}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, alignItems: 'center' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  resultBox: { backgroundColor: '#e9ecef', padding: 20, borderRadius: 10, width: '100%' },
  resultText: { fontSize: 16, fontFamily: 'monospace' }
});