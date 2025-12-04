import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, ScrollView, Platform } from 'react-native'; // <--- Added Platform
import axios from 'axios';
import styles from '../styles';

export default function ExpenseDetailScreen({ route, navigation }) {
  const { expense } = route.params;
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(expense.title);
  const [amount, setAmount] = useState(expense.amount.toString());
  const [category, setCategory] = useState(expense.category);

  const API_URL = 'https://walletwatcher-backend-h1b7.onrender.com/registration/api/expenses/';

  const performDelete = async () => {
    try {
      await axios.delete(`${API_URL}${expense.id}/`);
      
     
      if (Platform.OS !== 'web') {
        Alert.alert('Success', 'Deleted successfully');
      }
      navigation.goBack();
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to delete');
    }
  };

  const handleDelete = () => {
    if (Platform.OS === 'web') {
      if (confirm("Are you sure you want to delete this?")) {
        performDelete();
      }
    } else {
      Alert.alert(
        "Delete Expense",
        "Are you sure you want to delete this?",
        [
          { text: "Cancel", style: "cancel" },
          { 
            text: "Delete", 
            style: 'destructive',
            onPress: performDelete 
          }
        ]
      );
    }
  };
  

  const handleSave = async () => {
    try {
      if (!title || !amount || !category) {
        Alert.alert('Error', 'Fields cannot be empty');
        return;
      }

      await axios.put(`${API_URL}${expense.id}/`, {
        user: expense.user, 
        title: title,
        amount: parseFloat(amount),
        category: category,
        date: expense.date 
      });

      Alert.alert('Success', 'Expense Updated!');
      setIsEditing(false); 
      navigation.goBack();
    } catch (error) {
      console.error(error);
      Alert.alert('Update Failed', 'Could not save changes.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.containerCenter}>
      <View style={styles.card}>
        <Text style={styles.mainTitle}>
          {isEditing ? "Edit Expense" : "Transaction Details"}
        </Text>
        {isEditing ? (
          <>
            <Text style={styles.label}>Description</Text>
            <TextInput style={styles.input} value={title} onChangeText={setTitle} />

            <Text style={styles.label}>Category</Text>
            <TextInput style={styles.input} value={category} onChangeText={setCategory} />

            <Text style={styles.label}>Amount</Text>
            <TextInput 
              style={styles.input} 
              value={amount} 
              onChangeText={setAmount} 
              keyboardType="numeric"
            />

            <View style={{ gap: 10, marginTop: 10 }}>
              <Button title="Save Changes" color="#4CAF50" onPress={handleSave} />
              <Button title="Cancel" color="#666" onPress={() => setIsEditing(false)} />
            </View>
          </>
        ) : (
          <>
            <Text style={styles.detailLabel}>Title:</Text>
            <Text style={styles.detailValue}>{title}</Text>
            
            <Text style={styles.detailLabel}>Category:</Text>
            <Text style={styles.detailValue}>{category}</Text>
            
            <Text style={styles.detailLabel}>Amount:</Text>
            <Text style={styles.detailValue}>₱{amount}</Text>
            
            <Text style={styles.detailLabel}>Date:</Text>
            <Text style={styles.detailValue}>{expense.date}</Text>

            <View style={{ gap: 10, marginTop: 20 }}>
              <Button title="Edit Expense" color="#2196F3" onPress={() => setIsEditing(true)} />
              <Button title="Delete Entry" color="red" onPress={handleDelete} />
            </View>
          </>
        )}
      </View>
    </ScrollView>
  );
}