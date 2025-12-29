import axios from 'axios';
import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const endpointURL = 'https://6952614a3b3c518fca12765a.mockapi.io/books';
  const getListOfBooks = async () => {
    const response = await axios.get(endpointURL);
    console.log(JSON.stringify(response.data, null, 3));
  };
  getListOfBooks();
  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>
      <StatusBar style="auto" />
      <Button title="Press me" onPress={getListOfBooks} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
