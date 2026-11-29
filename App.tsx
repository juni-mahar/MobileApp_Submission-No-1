/**
 * @format
 */

import React, {useState} from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

type User = {
  fullName: string;
  email: string;
  dob: string;
  phone: string;
  password: string;
};

type InputProps = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
};

const CustomInput = ({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
}: InputProps) => (
  <View style={styles.inputContainer}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      placeholderTextColor="#999"
      value={value}
      onChangeText={onChangeText}
      secureTextEntry={secureTextEntry}
      keyboardType={keyboardType}
      autoCapitalize="none"
    />
  </View>
);

type ButtonProps = {
  title: string;
  onPress: () => void;
};

const CustomButton = ({title, onPress}: ButtonProps) => (
  <TouchableOpacity style={styles.mainButton} onPress={onPress}>
    <Text style={styles.buttonText}>{title}</Text>
  </TouchableOpacity>
);

const App = () => {
  // Decide which screen to display
  const [currentScreen, setCurrentScreen] = useState('signup');

  // Store multiple registered users
  const [users, setUsers] = useState<User[]>([]);

  // Sign Up fields
  const [fullName, setFullName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  // Login fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  
const handleRegister = () => {
  if (
    fullName === '' ||
    signupEmail.trim() === '' ||
    dob === '' ||
    phone === '' ||
    signupPassword === ''
  ) {
    Alert.alert('Error', 'Please fill all fields');
    return;
  }

  // Check whether this email is already registered
  const emailExists = users.some(
    user =>
      user.email.toLowerCase() === signupEmail.trim().toLowerCase()
  );

  if (emailExists) {
    Alert.alert('Error', 'This email is already registered');
    return;
  }

  // Create a new user object
  const newUser: User = {
    fullName: fullName,
    email: signupEmail.trim(),
    dob: dob,
    phone: phone,
    password: signupPassword,
  };

  // Add the new user to the users array
  setUsers([...users, newUser]);

  Alert.alert('Success', 'Registration successful');

  // Move to Login screen
  setLoginEmail(signupEmail.trim());
  setCurrentScreen('login');
};


  // Login User
  const handleLogin = () => {
    // Find user with matching email and password
    const foundUser = users.find(
      user =>
        user.email === loginEmail &&
        user.password === loginPassword,
    );

    if (foundUser) {
      Alert.alert('Success', 'User login successfully');
    } else {
      Alert.alert('Error', 'User not found');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled">

        {currentScreen === 'signup' ? (
          // SIGN UP SCREEN
          <View style={styles.screen}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => Alert.alert('Sign Up', 'Create your account')}>
              <Text style={styles.backText}>‹</Text>
            </TouchableOpacity>

            <Text style={styles.heading}>Sign up</Text>
            <Text style={styles.subHeading}>
              Create an account to continue
            </Text>

            <CustomInput
              label="Full Name"
              placeholder="Enter your full name"
              value={fullName}
              onChangeText={setFullName}
            />

            <CustomInput
              label="Email"
              placeholder="Enter your email"
              value={signupEmail}
              onChangeText={setSignupEmail}
              keyboardType="email-address"
            />

            <CustomInput
              label="Date of Birth"
              placeholder="DD/MM/YYYY"
              value={dob}
              onChangeText={setDob}
            />

            <CustomInput
              label="Phone Number"
              placeholder="Enter your phone number"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />

            <CustomInput
              label="Set Password"
              placeholder="Enter your password"
              value={signupPassword}
              onChangeText={setSignupPassword}
              secureTextEntry={true}
            />

            <CustomButton
              title="Register"
              onPress={handleRegister}
            />

            <View style={styles.bottomTextContainer}>
              <Text style={styles.bottomText}>
                Already have an account?{' '}
              </Text>

              <TouchableOpacity
                onPress={() => setCurrentScreen('login')}>
                <Text style={styles.linkText}>Login</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          // LOGIN SCREEN
          <View style={styles.screen}>
            <View style={styles.logoContainer}>
              <Text style={styles.logoText}>U</Text>
            </View>

            <Text style={styles.loginHeading}>
              Sign in to your Account
            </Text>

            <Text style={styles.subHeading}>
              Enter your email and password to log in
            </Text>

            <CustomInput
              label="Email"
              placeholder="Enter your email"
              value={loginEmail}
              onChangeText={setLoginEmail}
              keyboardType="email-address"
            />

            <CustomInput
              label="Password"
              placeholder="Enter your password"
              value={loginPassword}
              onChangeText={setLoginPassword}
              secureTextEntry={true}
            />

            <TouchableOpacity
              style={styles.forgotContainer}
              onPress={() =>
                Alert.alert('Forgot Password', 'Please contact support.')
              }>
              <Text style={styles.linkText}>Forgot Password?</Text>
            </TouchableOpacity>

            <CustomButton
              title="Log in"
              onPress={handleLogin}
            />

            

            <View style={styles.bottomTextContainer}>
              <Text style={styles.bottomText}>
                Don't have an account?{' '}
              </Text>

              <TouchableOpacity
                onPress={() => setCurrentScreen('signup')}>
                <Text style={styles.linkText}>Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  scrollContainer: {
    flexGrow: 1,
  },

  screen: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 20,
    paddingBottom: 30,
  },

  backButton: {
    marginBottom: 22,
  },

  backText: {
    fontSize: 32,
    color: '#222222',
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 8,
  },

  loginHeading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#222222',
    marginTop: 28,
    marginBottom: 8,
  },

  subHeading: {
    fontSize: 13,
    color: '#888888',
    marginBottom: 28,
  },

  inputContainer: {
    marginBottom: 18,
  },

  label: {
    fontSize: 14,
    color: '#333333',
    marginBottom: 8,
    fontWeight: '500',
  },

  input: {
    height: 49,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 7,
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#222222',
    backgroundColor: '#FFFFFF',
  },

  mainButton: {
    height: 49,
    backgroundColor: '#2864E8',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },

  bottomTextContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 28,
  },

  bottomText: {
    fontSize: 12,
    color: '#777777',
  },

  linkText: {
    fontSize: 12,
    color: '#2864E8',
    fontWeight: '600',
  },

  logoContainer: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#2864E8',
    justifyContent: 'center',
    alignItems: 'center',
  },

  logoText: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },

  forgotContainer: {
    alignItems: 'flex-end',
    marginTop: -5,
    marginBottom: 15,
  },

  orText: {
    textAlign: 'center',
    color: '#888888',
    marginVertical: 20,
    fontSize: 12,
  },

  socialButton: {
    height: 48,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  socialText: {
    color: '#333333',
    fontSize: 14,
    fontWeight: '500',
  },
});

export default App;
