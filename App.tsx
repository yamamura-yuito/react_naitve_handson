import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { TaskProvider } from './context/TaskContext';
import TodoScreen from './screens/TodoScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <TaskProvider>
        <StatusBar style="auto" />
        <TodoScreen />
      </TaskProvider>
    </SafeAreaProvider>
  );
}

