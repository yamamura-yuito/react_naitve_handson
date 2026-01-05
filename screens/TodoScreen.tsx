import React from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import TaskInput from '../components/TaskInput';
import SearchBar from '../components/SearchBar';
import TaskList from '../components/TaskList';
import ScreenContainer from '../components/ScreenContainer';

const TodoScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScreenContainer>
          <View style={styles.content}>
            <SearchBar />
            <View style={styles.taskListContainer}>
              <TaskList />
            </View>
            <TaskInput />
          </View>
        </ScreenContainer>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  taskListContainer: {
    flex: 1,
    minHeight: 0,
  },
});

export default TodoScreen;

