import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

// --- LOGIN SCREEN ---
const LoginScreen = ({ navigation }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // This now allows ANY username/password as long as they aren't empty
    if (username.trim() !== '' && password.trim() !== '') {
      navigation.navigate('Profile', { userName: username });
    } else {
      Alert.alert('Error', 'Please enter a username and password');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>LOGIN</Text>
      <TextInput
        style={styles.input}
        placeholder="Username"
        placeholderTextColor="#888"
        onChangeText={setUsername}
        value={username}
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#888"
        onChangeText={setPassword}
        value={password}
        secureTextEntry
      />
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>SIGN IN</Text>
      </TouchableOpacity>
    </View>
  );
};

// --- PROFILE SCREEN ---
const ProfileScreen = ({ route, navigation }) => {
  const { userName } = route.params;

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to exit?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Logout", 
          onPress: () => navigation.replace('Login'), // Sends user back to Login and clears stack
          style: "destructive" 
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>PROFILE</Text>
      
      {/* Blank Circle Photo */}
      <View style={styles.profileCircle} />

      <Text style={styles.welcomeText}>Welcome to your profile,</Text>
      <Text style={styles.userHighlight}>{userName}</Text>

      {/* Logout Button */}
      <TouchableOpacity 
        style={[styles.button, { marginTop: 50, backgroundColor: 'transparent', borderWidth: 1, borderColor: '#ff4444' }]} 
        onPress={handleLogout}
      >
        <Text style={[styles.buttonText, { color: '#ff4444' }]}>LOGOUT</Text>
      </TouchableOpacity>
    </View>
  );
};

// --- MAIN APP COMPONENT ---
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 30,
    backgroundColor: '#000', 
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 4,
    marginBottom: 40,
    textAlign: 'center',
  },
  input: {
    height: 55,
    backgroundColor: '#1a1a1a',
    color: '#fff',
    borderRadius: 4,
    paddingHorizontal: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#333',
  },
  button: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 4,
    alignItems: 'center',
  },
  buttonText: {
    color: '#000',
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
  profileCircle: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 1,
    borderColor: '#444',
    backgroundColor: '#111',
    alignSelf: 'center',
    marginBottom: 20,
  },
  welcomeText: {
    color: '#888',
    fontSize: 16,
    textAlign: 'center',
  },
  userHighlight: {
    color: '#fff',
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 5,
  },
});