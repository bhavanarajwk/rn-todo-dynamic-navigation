import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import {
  useUpdateTodoMutation,
  useDeleteTodoMutation,
  useGetTodosQuery,
} from '../api/todoApi';

export default function TodoItem({ item }) {
  const [updateTodo] = useUpdateTodoMutation();
  const [deleteTodo] = useDeleteTodoMutation();
  const { refetch } = useGetTodosQuery(null);

  const toggleStatus = async () => {
    await updateTodo({
      id: item.id,
      completed: !item.completed,
      title: item.title,
    });
    refetch();
  };

  const handleDelete = async () => {
    await deleteTodo(item.id);
    refetch();
  };

  return (
    <View style={styles.card}>
      <Text>{item.title}</Text>

      <View style={styles.row}>
        <TouchableOpacity style={styles.updateBtn} onPress={toggleStatus}>
          <Text style={styles.text}>Toggle</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
          <Text style={styles.text}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    padding: 12,
    marginVertical: 6,
    borderRadius: 6,
  },
  row: { flexDirection: 'row', marginTop: 10 },
  updateBtn: { backgroundColor: 'orange', padding: 8, marginRight: 10 },
  deleteBtn: { backgroundColor: 'red', padding: 8 },
  text: { color: 'white' },
});
