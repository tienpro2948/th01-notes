import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import NoteListScreen from './src/screens/NoteListScreen';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import NoteFormScreen from './src/screens/NoteFormScreen';
import { colors } from './src/theme/colors';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        initialRouteName="NoteList"
        screenOptions={{
          headerStyle: { backgroundColor: colors.primary },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: '600' },
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen
          name="NoteList"
          component={NoteListScreen}
          options={{ title: 'Ghi chú' }}
        />
        <Stack.Screen
          name="NoteDetail"
          component={NoteDetailScreen}
          options={{ title: 'Chi tiết ghi chú' }}
        />
        <Stack.Screen
          name="NoteForm"
          component={NoteFormScreen}
          options={{ title: 'Ghi chú mới' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
