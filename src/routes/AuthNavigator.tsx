import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screens/AuthScreens/SplashScreen';
import SignUpWithMobile from '../screens/AuthScreens/SignUpWithMobile';
import Otp from '../screens/AuthScreens/Otp';
import OnboardingScreen from '../screens/AuthScreens/OnboardingScreen';
import Home from '../screens/Home/Home';
import { Routes } from './types';

function AuthStack() {
  const Stack = createNativeStackNavigator<Routes>();
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="SplashScreen" component={SplashScreen} />
      <Stack.Screen name="OnboardingScreen" component={OnboardingScreen} />
      <Stack.Screen name="SignUpWithMobile" component={SignUpWithMobile} />
      <Stack.Screen name="Otp" component={Otp} />
      <Stack.Screen name="Home" component={Home} />
    </Stack.Navigator>
  );
}

export default AuthStack;
