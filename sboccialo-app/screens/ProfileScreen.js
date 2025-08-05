import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { auth } from '../firebase';

/**
 * ProfileScreen displays basic user information retrieved from Firebase
 * authentication.  Additional functionality such as viewing points,
 * badges and event history could be added here in the future.
 */
export default function ProfileScreen({ navigation }) {
  const user = auth.currentUser;

  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigation.replace('Login');
    } catch (err) {
      console.warn('Error signing out:', err);
    }
  };

  if (!user) {
    return (
      <View style={styles.container}>
        <Text>Nessun utente loggato.</Text>
        <Button title="Vai al login" onPress={() => navigation.replace('Login')} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.welcome}>Ciao, {user.email}</Text>
      {/* Qui potresti visualizzare punti, livello e storico eventi */}
      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcome: {
    fontSize: 20,
    marginBottom: 16,
  },
});