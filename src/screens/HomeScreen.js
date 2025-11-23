import React from 'react';
import { View, Text, Button } from 'react-native';
import auth from '@react-native-firebase/auth';

export default function HomeScreen() {
  return (
    <View style={{ padding: 20 }}>
      <Text>Welcome to Daily Planner</Text>

      <Button title="Logout" onPress={() => auth().signOut()} />
    </View>
  );
}
