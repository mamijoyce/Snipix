import { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../context/AuthContext";
import * as ImagePicker from "expo-image-picker";
import { db } from "../../firebaseConfig";
import { doc, getDoc, setDoc } from "firebase/firestore";

export default function Profile() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const [gif, setGif] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      if (!user) return;
      try {
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setGif(data.gif || null);
        }
      } catch (error) {
        console.log("Error loading profile:", error);
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, [user]);

  const saveProfile = async (newGif = gif) => {
    if (!user) return;
    try {
      const docRef = doc(db, "users", user.uid);
      await setDoc(docRef, { gif: newGif }, { merge: true });
    } catch (error) {
      console.log("Error saving profile:", error);
    }
  };

  const handleLogout = async () => {
    await logout();
    router.replace("/login");
  };

  const pickGif = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: false,
      quality: 1,
    });

    if (!result.canceled) {
      const selectedGif = result.assets[0].uri;
      setGif(selectedGif);
      await saveProfile(selectedGif);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center' }]}>
        <ActivityIndicator size="large" color="#9F2B68" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={pickGif}>
        <Image
          source={{
            uri:
              gif ||
              "https://i.pinimg.com/originals/73/6c/ce/736cce8d1fbe6c4e8bde07536b681316.gif",
          }}
          style={styles.gif}
        />
      </TouchableOpacity>

      <Text style={styles.title}>𝒫𝓇𝑜𝒻𝒾𝓁𝑒</Text>
      <Text style={styles.email}>Logged in as: {user?.email}</Text>

      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFB6C1", // Light pink background (matches Goals screen)
    padding: 20,
  },
  gif: {
    width: 220,
    height: 220,
    borderRadius: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "bold",
    color: "#9F2B68", // Dark magenta
  },
  email: {
    fontSize: 16,
    marginBottom: 30,
    color: "#7A1D4C", // Slightly lighter dark magenta
    fontWeight: "bold",
  },
  button: {
    padding: 10,
    backgroundColor: "#9F2B68", // Dark magenta button background
    borderRadius: 8,
    marginTop: 10,
    width: "60%",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    textAlign: "center",
  },
});
