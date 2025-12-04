import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack'; 

import LoginScreen from './pages/LoginScreen';
import RegisterScreen from './pages/RegisterScreen';
import HomeScreen from './pages/HomeScreen';
import AddExpenseScreen from './pages/AddExpenseScreen';
import ExpenseDetailScreen from './pages/ExpenseDetailScreen';

const Stack = createNativeStackNavigator();

export default function Dashboard() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="Register" 
          component={RegisterScreen} 
          options={{ headerShown: false }} 
        />
        
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Wallet Watcher', headerLeft: null }} 
        />
        
        <Stack.Screen 
          name="AddExpense" 
          component={AddExpenseScreen} 
          options={{ title: 'Add New Expense' }} 
        />
        
        <Stack.Screen 
          name="ExpenseDetail" 
          component={ExpenseDetailScreen} 
          options={{ title: 'Transaction Details' }} 
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}