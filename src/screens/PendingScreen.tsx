import React, { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet } from 'react-native';
import { useGetTodosQuery, useAddTodoMutation } from '../api/todoApi';
import TodoItem from '../components/TodoItem';

export default function PendingScreen() {
  const { data = [], isLoading, refetch } = useGetTodosQuery(null);
  const [addTodo] = useAddTodoMutation();
  const [text, setText] = useState('');

  const pendingTodos = data.filter(t => !t.completed);

  const handleAdd = async () => {
    if (!text) return;

    await addTodo({
      title: text,
      completed: false,
      userId: 1,
    });

    setText('');
    refetch();
  };

  if (isLoading) return <Text>Loading...</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pending Todos</Text>

      <TextInput
        style={styles.input}
        placeholder="Add Todo"
        value={text}
        onChangeText={setText}
      />

      <Button title="Add Todo" onPress={handleAdd} />

      <FlatList
        data={pendingTodos}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => <TodoItem item={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10 },
});
