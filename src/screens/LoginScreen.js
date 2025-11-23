import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import auth from '@react-native-firebase/auth';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function login() {
    if (loading) return;

    setLoading(true);
    setError("");

    try {
      await auth().signInWithEmailAndPassword(email, password);
      navigation.replace("Home");
    } catch (e) {
      setError("Invalid email or password");
      console.log(e);
    }

    setLoading(false);
  }

  return (
    <View style={styles.container}>

      {/* TITLE */}
      <Text style={styles.title}>Welcome Back 👋</Text>
      <Text style={styles.subtitle}>Log in to your Daily Planner</Text>

      {/* EMAIL INPUT */}
      <TextInput
        placeholder="Email"
        placeholderTextColor="#999"
        style={styles.input}
        onChangeText={setEmail}
      />

      {/* PASSWORD INPUT */}
      <TextInput
        placeholder="Password"
        placeholderTextColor="#999"
        secureTextEntry
        style={styles.input}
        onChangeText={setPassword}
      />

      {/* ERROR */}
      {error !== "" && <Text style={styles.error}>{error}</Text>}

      {/* LOGIN BUTTON */}
      <TouchableOpacity
        style={[styles.loginBtn, loading && { opacity: 0.7 }]}
        onPress={login}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator size="small" color="#fff" />
        ) : (
          <Text style={styles.loginText}>Login</Text>
        )}
      </TouchableOpacity>

      {/* BOTTOM TWO LINKS IN ONE ROW */}
      <View style={styles.bottomRow}>

        <TouchableOpacity onPress={() => navigation.navigate("Register")}>
          <Text style={styles.bottomText}>Don't have an account?</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("ResetPassword")}>
          <Text style={styles.bottomText}>Forgot Password?</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f7f7",
    padding: 25,
    justifyContent: "center",
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#222",
    marginBottom: 5,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 30,
    textAlign: "center",
  },

  input: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  loginBtn: {
    backgroundColor: "#007bff",
    paddingVertical: 15,
    borderRadius: 12,
    marginTop: 10,
  },

  loginText: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
    fontWeight: "600",
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
  },

  bottomText: {
    color: "#007bff",
    fontSize: 15,
  },

  error: {
    color: "red",
    marginBottom: 10,
    textAlign: "center",
  },
});
