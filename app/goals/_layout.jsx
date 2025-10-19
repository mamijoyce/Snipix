// app/goals/_layout.jsx
import { Tabs, Redirect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { GoalsProvider } from "../../context/GoalsContext";
import { useAuth } from "../context/AuthContext";

export default function GoalsLayout() {
  const { user, loading } = useAuth();

  if (loading) return null; // optional spinner
  if (!user) return <Redirect href="/login" />;

  return (
    <GoalsProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: "#9F2B68",   // Dark magenta active
          tabBarInactiveTintColor: "#E37383", // Rosy pink inactive
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Your Task",
            tabBarIcon: ({ focused, color }) => (
              <Ionicons
                size={24}
                name={focused ? "list" : "list-outline"}
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="create"
          options={{
            title: "Write Task",
            tabBarIcon: ({ focused, color }) => (
              <Ionicons
                size={24}
                name={focused ? "create" : "create-outline"}
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="update/[id]"
          options={{
            title: "Update Task",
            tabBarIcon: ({ focused, color }) => (
              <Ionicons
                size={24}
                name={focused ? "refresh" : "refresh-outline"}
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            tabBarIcon: ({ focused, color }) => (
              <Ionicons
                size={24}
                name={focused ? "person-circle" : "person-circle-outline"}
                color={color}
              />
            ),
          }}
        />
      </Tabs>
    </GoalsProvider>
  );
}
