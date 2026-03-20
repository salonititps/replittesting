import React, { useState } from 'react';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { store } from './src/store';
import TaskListScreen from './src/screens/TaskListScreen';
import TaskEditScreen from './src/screens/TaskEditScreen';

type Screen =
  | { name: 'list' }
  | { name: 'edit'; todoId: string };

export default function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'list' });

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        {screen.name === 'list' ? (
          <TaskListScreen
            onNavigateToEdit={(todoId) => setScreen({ name: 'edit', todoId })}
          />
        ) : (
          <TaskEditScreen
            todoId={screen.todoId}
            onBack={() => setScreen({ name: 'list' })}
          />
        )}
      </SafeAreaProvider>
    </Provider>
  );
}
