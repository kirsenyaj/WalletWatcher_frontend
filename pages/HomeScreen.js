import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, Button, Alert, Platform } from 'react-native'; 
import axios from 'axios'; 
import { useIsFocused } from '@react-navigation/native';
import styles from '../styles'; 

export default function HomeScreen({ route, navigation }) {
  const { user_id, name } = route.params || {}; 
  const [expenses, setExpenses] = useState([]);
  const isFocused = useIsFocused();

  const API_URL = 'https://walletwatcher-backend-h1b7.onrender.com/registration/api/expenses/';

  const fetchExpenses = async () => {
    try {
      if (!user_id) return;
      const response = await axios.get(`${API_URL}?user_id=${user_id}`);
      setExpenses(response.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    if (isFocused) fetchExpenses();
  }, [isFocused]);

  const performLogout = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  const handleLogout = () => {
    if (Platform.OS === 'web') {
      if (confirm("Are you sure you want to log out?")) {
        performLogout();
      }
    } else {
      Alert.alert(
        "Log Out",
        "Are you sure you want to log out?",
        [
          { text: "Cancel", style: "cancel" },
          { 
            text: "Log Out", 
            style: 'destructive',
            onPress: performLogout
          }
        ]
      );
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.listCard} 
      onPress={() => navigation.navigate('ExpenseDetail', { expense: item })}
    >
      <View>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemCategory}>{item.category}</Text>
      </View>
      <Text style={styles.itemAmount}>₱{item.amount}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      
      
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        
        
        <View style={{ flex: 1, marginRight: 10 }}> 
            <Text style={styles.welcomeText}>Hello, {name}!</Text>
            <Text style={{ fontSize: 14, color: '#444', marginTop: -10, marginBottom: 5 }}>
              Track your daily expenses and stay on budget!
            </Text>
        </View>

        
        <Button title="Log Out" color="red" onPress={handleLogout} />
      </View>

      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.emptyText}>No expenses yet.</Text>}
      />

      <View style={{ marginTop: 10 }}>
        <Button 
          title="Add Expense" 
          color="#ff6b6b"
          onPress={() => navigation.navigate('AddExpense', { user_id: user_id })} 
        />
      </View>
    </View>
  );
}