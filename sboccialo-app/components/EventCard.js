import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

/**
 * EventCard renders a summary view of an event suitable for lists.  It
 * displays an image if provided along with the title, date and
 * location.  Additional details could be added as needed.
 */
export default function EventCard({ event }) {
  return (
    <View style={styles.card}>
      {event.imageUrl && (
        <Image
          source={{ uri: event.imageUrl }}
          style={styles.image}
          resizeMode="cover"
        />
      )}
      <View style={styles.info}>
        <Text style={styles.title}>{event.title}</Text>
        <Text style={styles.date}>{event.date}</Text>
        <Text style={styles.location}>{event.location}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: 150,
  },
  info: {
    padding: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  date: {
    fontSize: 14,
    marginBottom: 2,
  },
  location: {
    fontSize: 14,
    color: '#555',
  },
});