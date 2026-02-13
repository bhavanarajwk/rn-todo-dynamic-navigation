import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import AddTodoScreen from '../screens/AddTodoScreen';
import TodoScreen from '../screens/TodoScreen';
import CompletedScreen from '../screens/CompletedScreen';
import PendingScreen from '../screens/PendingScreen';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {

  return (
    <Tab.Navigator>

      <Tab.Screen name="Add" component={AddTodoScreen} />
      <Tab.Screen name="All" component={TodoScreen} />
      <Tab.Screen name="Pending" component={PendingScreen} />
      <Tab.Screen name="Completed" component={CompletedScreen} />

    </Tab.Navigator>
  );
}
