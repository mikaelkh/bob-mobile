import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { Colors } from './src/constants/colors';
import LoginScreen from './src/screens/LoginScreen';
import OTPVerificationScreen from './src/screens/OTPVerificationScreen';
import VerifyInformationScreen from './src/screens/VerifyInformationScreen';

export type RootStackParamList = {
  Login: undefined;
  OTPVerification: { phoneNumber?: string } | undefined;
  VerifyInformation: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Colors.background },
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="OTPVerification" component={OTPVerificationScreen} />
        <Stack.Screen name="VerifyInformation" component={VerifyInformationScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
