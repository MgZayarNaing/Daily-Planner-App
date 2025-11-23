import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export function useTasks() {
  const [tasks, setTasks] = useState([]);

  async function loadTasks() {
    const json = await AsyncStorage.getItem('tasks');
    if (json) setTasks(JSON.parse(json));
  }

  async function saveTasks(list) {
    setTasks(list);
    await AsyncStorage.setItem('tasks', JSON.stringify(list));
  }

  useEffect(() => {
    loadTasks();
  }, []);

  return { tasks, saveTasks };
}
