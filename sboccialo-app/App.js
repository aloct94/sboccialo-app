import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Import our screens
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import EventDetailScreen from './screens/EventDetailScreen';
import ProfileScreen from './screens/ProfileScreen';

// Initialize Firebase once at app startup
import { initFirebase } from './firebase';

// Call initFirebase here so that other modules can safely import auth/db
initFirebase();

const Stack = createStackNavigator();

/**
 * The root component of the Sboccialo App.  This sets up the navigation
 * structure for the app using a stack navigator.  The first screen
 * presented to users is the Login screen; once logged in the Home
 * screen will be shown.  Additional screens include event details and
 * the user's profile.  All screens are registered with the stack
 * navigator below.
 */
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Eventi' }}
        />
        <Stack.Screen
          name="EventDetails"
          component={EventDetailScreen}
          options={{ title: 'Dettaglio Evento' }}
        />
        <Stack.Screen
          name="Profile"
          component={ProfileScreen}
          options={{ title: 'Profilo' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}