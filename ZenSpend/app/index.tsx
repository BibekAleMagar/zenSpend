import { useStore } from "@/components/store/useStore";
import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";

export default function ZenSpendApp() {
  const { expenses, addExpense, removeExpense, getTotalExpenses } = useStore();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const handleAdd = () => {
    if (title && amount) {
      addExpense(title, parseFloat(amount));
      setTitle("");
      setAmount("");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header & Total */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Total Balance</Text>
        <Text style={styles.totalAmount}>${getTotalExpenses().toFixed(2)}</Text>
      </View>

      {/* Input Section */}
      <View style={styles.inputCard}>
        <TextInput
          style={styles.input}
          placeholder="What did you buy?"
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={styles.input}
          placeholder="Amount"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />
        <TouchableOpacity style={styles.button} onPress={handleAdd}>
          <Text style={styles.buttonText}>Add Transaction</Text>
        </TouchableOpacity>
      </View>

      {/* List Section */}
      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.expenseItem}>
            <View>
              <Text style={styles.expenseTitle}>{item.title}</Text>
              <Text style={styles.expenseDate}>
                {item.date.toLocaleDateString()}
              </Text>
            </View>
            <TouchableOpacity onPress={() => removeExpense(item.id)}>
              <Text style={styles.expenseAmount}>
                -${item.amount.toFixed(2)}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  header: {
    padding: 30,
    backgroundColor: "#E6F4FE",
    alignItems: "center",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTitle: { fontSize: 16, color: "#64748B", fontWeight: "600" },
  totalAmount: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#0F172A",
    marginTop: 10,
  },
  inputCard: {
    padding: 20,
    margin: 20,
    backgroundColor: "#fff",
    borderRadius: 20,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
    paddingVertical: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#3B82F6",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  expenseItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
    marginHorizontal: 20,
    backgroundColor: "#fff",
    borderRadius: 15,
    marginBottom: 10,
    alignItems: "center",
  },
  expenseTitle: { fontSize: 16, fontWeight: "600", color: "#1E293B" },
  expenseDate: { fontSize: 12, color: "#94A3B8" },
  expenseAmount: { fontSize: 16, fontWeight: "bold", color: "#EF4444" },
});
