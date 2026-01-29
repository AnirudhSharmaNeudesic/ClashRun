import { Text, View, Image, TextInput, TouchableOpacity, Button } from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../auth.js';
export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const navigation = useNavigation<any>();

  const handleLogin = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      const idToken = await user.getIdToken();
      setToken(idToken);
      console.log('Login successful, token:', idToken);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };
  return (
    <View
      style={{
        height: 300,
        width: 300,
        backgroundColor: '#02435fb4',
        borderRadius: 10,
        padding: 20,
      }}>
      <Text style={{ marginBottom: 6, color: 'white', fontWeight: '700' }}>Email</Text>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          borderWidth: 1,
          borderColor: 'gray',
          borderRadius: 15,
          backgroundColor: '#e8f0fe',
          paddingHorizontal: 12,
          height: 50,
          marginBottom: 16,
        }}>
        <Image
          source={require('../assets/mail.png')}
          style={{
            width: 20,
            height: 20,
            tintColor: '#6b8ea4',
            marginRight: 10,
          }}
        />

        <TextInput
          placeholder="Enter your email"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            console.log('Email:', text);
          }}
          placeholderTextColor="#6b8ea4"
          style={{
            flex: 1,
            fontSize: 18,
            height: 40,
            maxWidth: '90%',
          }}
        />
      </View>

      <Text style={{ marginBottom: 6, color: 'white', fontWeight: '700' }}>Password</Text>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          borderWidth: 1,
          borderColor: 'gray',
          borderRadius: 15,
          backgroundColor: '#e8f0fe',
          paddingHorizontal: 12,
          height: 50,
        }}>
        <TextInput
          placeholder="Enter your password"
          value={password}
          onChangeText={(text) => setPassword(text)}
          placeholderTextColor="#6b8ea4"
          secureTextEntry={!passwordVisible}
          style={{
            fontSize: 18,
            height: 40,
            maxWidth: '90%',
          }}
        />

        <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
          <Image
            source={
              passwordVisible
                ? require('../assets/eye-open.png')
                : require('../assets/eye-close.png')
            }
            style={{
              width: 20,
              height: 20,
              tintColor: '#6b8ea4',
            }}
          />
        </TouchableOpacity>
      </View>
      <View style={{ marginLeft: 40, marginTop: 30 }}>
        <TouchableOpacity
          onPress={handleLogin}
          style={{
            width: 180,
            height: 50,
            backgroundColor: '#1e90ff',
            borderRadius: 25,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }}>Login</Text>
        </TouchableOpacity>
      </View>
      <Text style={{ flexDirection: 'row', marginTop: 5, marginLeft: 25 }}>
        <Text style={{ color: 'white' }}>Don't have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
          <Text style={{ color: '#1e90ff', fontWeight: 'bold' }}>Sign Up</Text>
        </TouchableOpacity>{' '}
      </Text>
    </View>
  );
}
