import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MenuScreen from './src/screens/MenuScreen';
import { RootStackParamList } from './src/types/navigation';
import ExerciseScreen from './src/screens/ExerciseScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Menu">
        <Stack.Screen name="Menu" component={MenuScreen} options={{ title: 'Bienvenid@ Tarea Semana 1' }} />
        <Stack.Screen name="Ejercicio" component={ExerciseScreen} options={({ route }) => ({ title: `Ejercicio ${route.params.id}` })} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}