import React, { useState } from 'react';
import { View, TextInput, Button } from 'react-native';
import { useDispatch } from 'react-redux';
import { addTodo } from '../redux/todoSlice';

export default function AddTodoScreen() {

  const [text, setText] = useState('');
  const dispatch = useDispatch();

  const handleAdd = () => {

    if (!text) return;

    dispatch(addTodo({
      id: Date.now(),
      title: text,
      completed: false
    }));

    setText('');
  };

  return (
    <View style={{ padding: 20 }}>

      <TextInput
        placeholder="Enter Todo"
        value={text}
        onChangeText={setText}
        style={{ borderWidth: 1, padding: 10 }}
      />

      <Button title="Add Todo" onPress={handleAdd} />

    </View>
  );
}
