import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, ScrollView } from 'react-native';
import axios from 'axios';
import styles from '../styles';

export default function ExpenseDetailScreen({ route, navigation }) {
  const { expense } = route.params;
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(expense.title);
  const [amount, setAmount] = useState(expense.amount.toString());
  const [category, setCategory] = useState(expense.category);
  const API_URL = 'https://walletwatcher-backend-h1b7.onrender.com/registration/api/expenses/';

  const handleDelete = async () => {
    Alert.alert("Delete", "Are you sure?", [{ text: "Cancel" }, { text: "Delete", style: 'destructive', onPress: async () => {
      try { await axios.delete(`${API_URL}${expense.id}/`); navigation.goBack(); } catch (error) { Alert.alert('Error', 'Failed to delete'); }
    }}]);
  };

  const handleSave = async () => {
    try {
      await axios.put(`${API_URL}${expense.id}/`, { user: expense.user, title, amount: parseFloat(amount), category, date: expense.date });
      setIsEditing(false); navigation.goBack();
    } catch (error) { Alert.alert('Error', 'Update Failed'); }
  };

  return (
    <ScrollView contentContainerStyle={styles.containerCenter}>
      <View style={styles.card}>
        <Text style={styles.mainTitle}>{isEditing ? "Edit Expense" : "Details"}</Text>
        {isEditing ? (
          <>
            <TextInput style={styles.input} value={title} onChangeText={setTitle} />
            <TextInput style={styles.input} value={category} onChangeText={setCategory} />
            <TextInput style={styles.input} value={amount} onChangeText={setAmount} keyboardType="numeric" />
            <Button title="Save" color="#4CAF50" onPress={handleSave} />
            <Button title="Cancel" color="#666" onPress={() => setIsEditing(false)} />
          </>
        ) : (
          <>
            <Text style={styles.detailLabel}>Title:</Text><Text style={styles.detailValue}>{title}</Text>
            <Text style={styles.detailLabel}>Amount:</Text><Text style={styles.detailValue}>₱{amount}</Text>
            <Button title="Edit" onPress={() => setIsEditing(true)} />
            <Button title="Delete" color="red" onPress={handleDelete} />
          </>
        )}
      </View>
    </ScrollView>
  );
}