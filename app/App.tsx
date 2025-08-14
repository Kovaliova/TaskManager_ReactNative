import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import 'react-native-get-random-values';
import HomeScreen from '../app/screens/HomeScreen';

const App = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <HomeScreen />
    </SafeAreaView>
  );
};

export default App;