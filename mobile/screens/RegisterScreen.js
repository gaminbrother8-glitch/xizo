import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert, ScrollView } from 'react-native';
import axios from 'axios';

const RegisterScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [vehicleType, setVehicleType] = useState('economy');
  const [loading, setLoading] = useState(false);
  const [userType, setUserType] = useState('user');

  const API_URL = 'http://your-api-url:5000';

  const handleRegister = async () => {
    if (!name || !email || !phone || !password) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    if (userType === 'captain' && !vehicleNumber) {
      Alert.alert('Error', 'Please enter vehicle number');
      return;
    }

    setLoading(true);
    try {
      if (userType === 'user') {
        await axios.post(`${API_URL}/api/auth/user/register`, { name, email, phone, password });
      } else {
        await axios.post(`${API_URL}/api/auth/captain/register`, {
          name,
          email,
          phone,
          password,
          vehicleNumber,
          vehicleType,
        });
      }
      Alert.alert('Success', '✅ Registration successful. Please login.');
      navigation.navigate('Login');
    } catch (err) {
      Alert.alert('Error', err.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      {/* User Type Toggle */}
      <View style={styles.toggleContainer}>
        <TouchableOpacity
          style={[styles.toggleButton, userType === 'user' && styles.toggleActive]}
          onPress={() => setUserType('user')}
        >
          <Text style={styles.toggleText}>User</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toggleButton, userType === 'captain' && styles.toggleActive]}
          onPress={() => setUserType('captain')}
        >
          <Text style={styles.toggleText}>Captain</Text>
        </TouchableOpacity>
      </View>

      <TextInput style={styles.input} placeholder="Name" placeholderTextColor="#888" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#888" value={email} onChangeText={setEmail} keyboardType="email-address" />
      <TextInput style={styles.input} placeholder="Phone" placeholderTextColor="#888" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />

      {userType === 'captain' && (
        <>
          <TextInput style={styles.input} placeholder="Vehicle Number" placeholderTextColor="#888" value={vehicleNumber} onChangeText={setVehicleNumber} />
          <View style={styles.vehicleTypeContainer}>
            {['economy', 'premium', 'bike'].map((type) => (
              <TouchableOpacity
                key={type}
                style={[styles.vehicleTypeButton, vehicleType === type && styles.vehicleTypeActive]}
                onPress={() => setVehicleType(type)}
              >
                <Text style={styles.vehicleTypeText}>{type}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      )}

      <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#888" value={password} onChangeText={setPassword} secureTextEntry />

      <TouchableOpacity style={[styles.button, loading && styles.buttonDisabled]} onPress={handleRegister} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? 'Registering...' : 'Register'}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.link}>Already have an account? Login</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#121212',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFD600',
    marginBottom: 20,
  },
  toggleContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: '#1E1E1E',
    alignItems: 'center',
    marginHorizontal: 5,
    borderRadius: 8,
  },
  toggleActive: {
    backgroundColor: '#FFD600',
  },
  toggleText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: '#1E1E1E',
    color: '#fff',
    padding: 15,
    marginBottom: 12,
    borderRadius: 8,
  },
  vehicleTypeContainer: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  vehicleTypeButton: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: '#1E1E1E',
    alignItems: 'center',
    marginHorizontal: 4,
    borderRadius: 8,
  },
  vehicleTypeActive: {
    backgroundColor: '#FFD600',
  },
  vehicleTypeText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#FFD600',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
  link: {
    color: '#FFD600',
    textAlign: 'center',
    marginTop: 15,
  },
});

export default RegisterScreen;
