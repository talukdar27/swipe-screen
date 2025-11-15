import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';
import UserPreferenceScreen from '../screens/userpreference';
import FreelancerLoadingScreen from "../screens/freelancerloading";
import clientloadingscreen from "../screens/clientloading";
import ProjectSwipeScreen from '../screens/ProjectSwipeScreen';
import StudentSwipeScreen from '../screens/StudentSwipeScreen';
import MatchScreen from '../screens/MatchScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
        initialRouteName='MatchScreen'
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="UserPreference" component={UserPreferenceScreen} />
        <Stack.Screen name="FreelancerLoading" component={FreelancerLoadingScreen} />
        <Stack.Screen name="Clientloading" component={clientloadingscreen} />
        <Stack.Screen name="ProjectSwipeScreen" component={ProjectSwipeScreen} />
        <Stack.Screen name="StudentSwipeScreen" component={StudentSwipeScreen} />
        <Stack.Screen name='MatchScreen' component={MatchScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}