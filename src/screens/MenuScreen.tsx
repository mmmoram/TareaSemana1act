import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Menu'>;

const EJERCICIOS = [
  { id: 1, titulo: "Cálculo de Descuento" },
  { id: 2, titulo: "Suma y Promedio" },
  { id: 3, titulo: "Conversión de Moneda" },
  { id: 4, titulo: "Promedio Estudiantes" },
  { id: 5, titulo: "Filtro de Precios" },
  { id: 6, titulo: "Búsqueda en Catálogo" },
  { id: 7, titulo: "Interfaz Dispositivos" },
  { id: 8, titulo: "Parámetros Opcionales" },
  { id: 9, titulo: "Estadísticas Edades" },
  { id: 10, titulo: "Ordenamiento Precios" },
];

export default function MenuScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <FlatList
        data={EJERCICIOS}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.button}
            onPress={() => navigation.navigate('Ejercicio', { id: item.id, titulo: item.titulo })}
          >
            <Text style={styles.buttonText}>{item.id}. {item.titulo}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0f2f5' },
  button: { backgroundColor: '#007AFF', padding: 15, borderRadius: 10, marginBottom: 10 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});