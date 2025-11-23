import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { getAuth, sendPasswordResetEmail } from '@react-native-firebase/auth';

export default function ResetPassword({ navigation }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ message: "", color: "green" });

  async function reset() {
    if (!email) {
      setStatus({ message: "Email is required.", color: "red" });
      return;
    }

    const auth = getAuth();

    try {
      await sendPasswordResetEmail(auth, email);
      setStatus({
        message: "Password reset email sent! Check your inbox.",
        color: "green",
      });
    } catch (e) {
      console.log(e.code);

      if (e.code === "auth/user-not-found") {
        setStatus({
          message: "No account found with this email.",
          color: "red",
        });
      } else if (e.code === "auth/invalid-email") {
        setStatus({
          message: "Invalid email format.",
          color: "red",
        });
      } else {
        setStatus({
          message: "Error sending reset email. Try again.",
          color: "red",
        });
      }
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reset Password</Text>
      <Text style={styles.subtitle}>Enter your email to reset your password.</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#999"
        onChangeText={setEmail}
      />

      {status.message !== "" && (
        <Text style={[styles.message, { color: status.color }]}>
          {status.message}
        </Text>
      )}

      <TouchableOpacity style={styles.btn} onPress={reset}>
        <Text style={styles.btnText}>Send Reset Link</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>Back to Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 25, justifyContent: "center", backgroundColor: "#f7f7f7" },
  title: { fontSize: 30, fontWeight: "700", marginBottom: 10, textAlign: "center" },
  subtitle: { fontSize: 15, color: "#666", marginBottom: 25, textAlign: "center" },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    marginBottom: 10,
  },
  btn: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },
  btnText: { fontSize: 16, textAlign: "center", color: "#fff", fontWeight: "600" },
  message: { textAlign: "center", marginBottom: 10, fontSize: 14 },
  back: { marginTop: 20, textAlign: "center", color: "#007bff", fontSize: 16 },
});
