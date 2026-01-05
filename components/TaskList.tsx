import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useTasks } from '../context/TaskContext';
import TaskItem from './TaskItem';

const TaskList: React.FC = () => {
  const { filteredTasks } = useTasks();

  return (
    <FlatList
      style={styles.list}
      data={filteredTasks}
      keyExtractor={(task) => task.id}
      renderItem={({ item }) => <TaskItem task={item} />}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={
        filteredTasks.length === 0 ? styles.emptyContainer : styles.contentContainer
      }
      ListEmptyComponent={<Text style={styles.emptyText}>タスクがありません</Text>}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  contentContainer: {
    paddingVertical: 4,
  },
  separator: {
    height: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyText: {
    fontSize: 16,
    color: '#999999',
  },
});

export default TaskList;

