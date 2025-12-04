import React, { useState } from 'react';
import { View, Text, Button, TextInput, Alert, StyleSheet } from 'react-native'; 
import axios from 'axios';
import styles from '../styles';

export default function RegisterScreen({ navigation }) {


    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        password: "",
    });

    const API_URL = 'https://walletwatcher-backend-h1b7.onrender.com/registration/api/register/';

    const handleChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
    };

    const handleRegister = async () => {
        if (!formData.first_name || !formData.last_name || !formData.email || !formData.password) {
            Alert.alert('Error', 'Please fill in all required fields');
            return;
        }

        try {
            console.log("Sending Registration Data:", formData);

            const response = await axios.post(API_URL, {
                first_name: formData.first_name,
                last_name: formData.last_name,
                email: formData.email,
                password: formData.password,
                username: formData.email 
            });

            console.log("Success:", response.data);
            Alert.alert('Success', 'Account created successfully!');
            navigation.navigate("Login"); 

        } catch (error) {
            console.error("Registration Error:", error);
            if (error.response) {
                Alert.alert('Registration Failed', JSON.stringify(error.response.data));
            } else {
                Alert.alert('Error', 'Could not connect to server.');
            }
        }
    };

    return (
        <View style={styles.containerCenter}> 
            <View style={styles.card}>
                <Text style={styles.mainTitle}>User Registration</Text>

                <TextInput
                    style={styles.input}
                    placeholder='First Name'
                    value={formData.first_name}
                    onChangeText={(text) => handleChange('first_name', text)}
                />

                <TextInput
                    style={styles.input}
                    placeholder='Last Name'
                    value={formData.last_name}
                    onChangeText={(text) => handleChange('last_name', text)}
                />

                <TextInput
                    style={styles.input}
                    placeholder='Email'
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={formData.email}
                    onChangeText={(text) => handleChange('email', text)}
                />

                <TextInput
                    style={styles.input}
                    placeholder='Password'
                    secureTextEntry
                    value={formData.password}
                    onChangeText={(text) => handleChange('password', text)}
                />

                {}
                <Button
                    title="Register"
                    color="#ff6b6b"
                    onPress={handleRegister} 
                />
                
                {}
                <Button 
                    title="Back to Login" 
                    color="#666" 
                    onPress={() => navigation.navigate("Login")} 
                />
            </View>
        </View>
    );
}