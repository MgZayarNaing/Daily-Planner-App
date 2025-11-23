import React, { useState } from 'react';
import { View, TextInput, Button } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function AddTaskScreen() {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(new Date());

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Task Name"
        value={title}
        onChangeText={setTitle}
        style={{ borderWidth: 1, padding: 10, marginBottom: 20 }}
      />

      <DateTimePicker
        value={date}
        mode="datetime"
        onChange={(e, d) => d && setDate(d)}
      />

      <Button title="Save Task" onPress={() => {}} />
    </View>
  );
}
