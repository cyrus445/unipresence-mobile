// navigation/AppNavigator.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import ScheduleScreen from '../screens/ScheduleScreen';
import FaceRecognitionScreen from '../screens/FaceRecognitionScreen';
import FingerprintScreen from '../screens/FingerprintScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Schedule" component={ScheduleScreen} />
        <Stack.Screen name="FaceRecognition" component={FaceRecognitionScreen} />
        <Stack.Screen name="Fingerprint" component={FingerprintScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}