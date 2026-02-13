import React from 'react';
import { View, Text, Button } from 'react-native';
import { useDispatch } from 'react-redux';
import { deleteTodo, toggleTodo } from '../redux/todoSlice';

export default function TodoItem({ item }) {

  const dispatch = useDispatch();

  return (
    <View style={{ borderWidth: 1, padding: 10, marginVertical: 5 }}>

      <Text style={{ fontSize: 16 }}>
        {item.title}
      </Text>

      <Button
        title="Toggle Complete"
        onPress={() => dispatch(toggleTodo(item.id))}
      />

      <Button
        title="Delete"
        color="red"
        onPress={() => dispatch(deleteTodo(item.id))}
      />

    </View>
  );
}
