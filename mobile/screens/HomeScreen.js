import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, TextInput } from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const HomeScreen = ({ navigation }) => {
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropLocation, setDropLocation] = useState('');
  const [vehicleType, setVehicleType] = useState('economy');
  const [rides, setRides] = useState([]);
  const [userToken, setUserToken] = useState('');

  const API_URL = 'http://your-api-url:5000';

  useEffect(() => {
    const getToken = async () => {
      const token = await AsyncStorage.getItem('userToken');
      setUserToken(token);
      fetchRides(token);
    };
    getToken();
  }, []);

  const fetchRides = async (token) => {
    try {
      const response = await axios.get(`${API_URL}/api/rides/live`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRides(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleRequestRide = async () => {
    if (!pickupLocation || !dropLocation) {
      alert('Please fill all fields');
      return;
    }

    try {
      await axios.post(
        `${API_URL}/api/rides/request`,
        {
          pickupLocation: { address: pickupLocation },
          dropLocation: { address: dropLocation },
          vehicleType,
        },
        { headers: { Authorization: `Bearer ${userToken}` } }
      );
      alert('✅ Ride requested successfully');
      setPickupLocation('');
      setDropLocation('');
      fetchRides(userToken);
    } catch (err) {
      alert('Error requesting ride');
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem('userToken');
    await AsyncStorage.removeItem('userType');
    navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Xizo</Text>
        <TouchableOpacity onPress={handleLogout}>
          <Text style={styles.logoutBtn}>Logout</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Request a Ride</Text>

      <TextInput
        style={styles.input}
        placeholder="Pickup Location"
        placeholderTextColor="#888"
        value={pickupLocation}
        onChangeText={setPickupLocation}
      />
      <TextInput
        style={styles.input}
        placeholder="Drop Location"
        placeholderTextColor="#888"
        value={dropLocation}
        onChangeText={setDropLocation}
      />

      <View style={styles.vehicleContainer}>
        {['economy', 'premium', 'bike'].map((type) => (
          <TouchableOpacity
            key={type}
            style={[styles.vehicleButton, vehicleType === type && styles.vehicleActive]}
            onPress={() => setVehicleType(type)}
          >
            <Text style={styles.vehicleText}>{type}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.requestButton} onPress={handleRequestRide}>
        <Text style={styles.requestButtonText}>Request Ride</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Live Rides</Text>

      <FlatList
        data={rides}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.rideCard}>
            <Text style={styles.rideId}>Ride: {item.rideId}</Text>
            <Text style={styles.rideInfo}>Status: {item.status}</Text>
            <Text style={styles.rideInfo}>Pickup: {item.pickupLocation?.address}</Text>
            <Text style={styles.rideInfo}>Drop: {item.dropLocation?.address}</Text>
            {item.fare && <Text style={styles.rideFare}>Fare: ₹{item.fare}</Text>}
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 15,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFD600',
  },
  logoutBtn: {
    color: '#FFD600',
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#1E1E1E',
    color: '#fff',
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
  },
  vehicleContainer: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  vehicleButton: {
    flex: 1,
    paddingVertical: 10,
    backgroundColor: '#1E1E1E',
    alignItems: 'center',
    marginHorizontal: 4,
    borderRadius: 8,
  },
  vehicleActive: {
    backgroundColor: '#FFD600',
  },
  vehicleText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  requestButton: {
    backgroundColor: '#FFD600',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  requestButtonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
  rideCard: {
    backgroundColor: '#1E1E1E',
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
  },
  rideId: {
    color: '#FFD600',
    fontWeight: 'bold',
  },
  rideInfo: {
    color: '#fff',
    marginTop: 5,
  },
  rideFare: {
    color: '#4CAF50',
    marginTop: 5,
    fontWeight: 'bold',
  },
});

export default HomeScreen;
