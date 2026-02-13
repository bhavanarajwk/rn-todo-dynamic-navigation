import React from 'react';
import { FlatList } from 'react-native';
import { useSelector } from 'react-redux';
import TodoItem from '../components/TodoItem';

export default function TodoScreen() {

  const todos = useSelector(state => state.todos);

  return (
    <FlatList
      data={todos}
      keyExtractor={i => i.id.toString()}
      renderItem={({ item }) => <TodoItem item={item} />}
    />
  );
}
