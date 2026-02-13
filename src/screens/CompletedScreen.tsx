import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useGetTodosQuery } from '../api/todoApi';
import TodoItem from '../components/TodoItem';

export default function CompletedScreen() {
  const { data = [], isLoading } = useGetTodosQuery(null);

  const completedTodos = data.filter(t => t.completed);

  if (isLoading) return <Text>Loading...</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Completed Todos</Text>

      <FlatList
        data={completedTodos}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => <TodoItem item={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
});
