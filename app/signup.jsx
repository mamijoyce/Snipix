import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, KeyboardAvoidingView, Platform } from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { useRouter } from "expo-router";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSignup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      // Sign out right after creating the account
      await auth.signOut();
      // Redirect to login page instead of home
      router.replace("/login");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <KeyboardAvoidingView
    style={{ flex: 1 }}
    behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
    <View style={styles.container}>
      <Image
        source={require("../assets/images/hellokitty.gif")}
        style={styles.gif}
        resizeMode="cover"
      />

      <Text style={styles.title}>Sign Up</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        placeholderTextColor="#9F2B68"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        placeholderTextColor="#9F2B68"
      />

      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>SIGN UP</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/login")}>
        <Text style={styles.link}>Already have an account? Login</Text>
      </TouchableOpacity>
    </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    backgroundColor: '#FFB6C1', // Light pink background
  },
  gif: {
    width: 230,
    height: 230,
    borderRadius: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 34,
    fontWeight: "900",
    marginBottom: 20,
    color: '#9F2B68', // Dark magenta title
    textAlign: "center",
  },
  input: {
    width: "80%",
    backgroundColor: '#FFF0F3', // Very light pink input background
    borderWidth: 1,
    borderColor: '#9F2B68', // Dark magenta border
    padding: 14,
    marginVertical: 8,
    borderRadius: 12,
    fontSize: 16,
    color: '#4A004A', // Dark text for readability
  },
  button: {
    backgroundColor: '#E37383', // Rosy pink button
    paddingVertical: 14,
    borderRadius: 12,
    width: "80%",
    alignItems: "center",
    marginTop: 20,
    elevation: 5,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
  link: {
    marginTop: 20,
    color: "#9F2B68", // Dark magenta link
    fontSize: 15,
    fontWeight: "600",
  },
  error: {
    color: "#9F2B68",
    marginBottom: 10,
    textAlign: "center",
  },
});
