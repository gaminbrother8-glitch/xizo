import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const RideScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Active Ride</Text>
      <View style={styles.rideDetails}>
        <Text style={styles.label}>Pickup:</Text>
        <Text style={styles.value}>Downtown Station</Text>
        <Text style={styles.label}>Drop:</Text>
        <Text style={styles.value}>Airport Terminal 3</Text>
        <Text style={styles.label}>Fare:</Text>
        <Text style={styles.value}>₹240</Text>
      </View>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Cancel Ride</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFD600',
    marginBottom: 20,
  },
  rideDetails: {
    backgroundColor: '#1E1E1E',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  label: {
    color: '#999',
    fontSize: 14,
    marginTop: 10,
  },
  value: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#FF6B6B',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default RideScreen;
