import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { useTasks } from '../context/TaskContext';

const SearchBar: React.FC = () => {
  const { searchQuery, setSearchQuery } = useTasks();

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="タスクを検索..."
        value={searchQuery}
        onChangeText={setSearchQuery}
        returnKeyType="search"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
});

export default SearchBar;

