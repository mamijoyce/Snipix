import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, KeyboardAvoidingView, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useGoals } from "../../hooks/useGoals";
import { useRouter } from "expo-router";

const Goals = () => {
  const { goals, deleteGoal } = useGoals(); 
  const router = useRouter();

  // Helper function to format the date nicely
  const formatDate = (isoString) => {
    if (!isoString) return "";
    const date = new Date(isoString);
    return date.toLocaleString(); // e.g., "10/8/2025, 12:34:56 PM"
  };

  return (
    <KeyboardAvoidingView
    style={{ flex: 1 }}
    behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
    <SafeAreaView style={styles.container}>
      <Image 
        source={require('../../assets/images/ror.gif')}
        style={styles.gif}
        resizeMode="cover" 
      />

      <Text style={styles.title}> Your Task </Text>

      {goals.length === 0 ? (
        <Text style={styles.emptyText}>Whats up yowww!</Text>
      ) : (
        <FlatList
          data={goals}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.goalItem}>
              <View style={{ flex: 1 }}>
                <Text style={styles.goalText}>{item.goal}</Text>
                {item.description ? (
                  <Text style={styles.descriptionText}>{item.description}</Text>
                ) : null}
                {item.createdAt ? (
                  <Text style={styles.dateText}>Task: {formatDate(item.createdAt)}</Text>
                ) : null}
              </View>

              <View style={styles.buttonsContainer}>
                <TouchableOpacity
                  style={styles.updateBtn}
                  onPress={() => router.push(`/goals/update/${item.id}`)}
                >
                  <Text style={styles.updateText}>EDIT</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.deleteBtn}
                  onPress={() => deleteGoal(item.id)}
                >
                  <Text style={styles.deleteText}>DELETE</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}
    </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default Goals;

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    paddingTop: 30, 
    paddingHorizontal: 20, 
    backgroundColor: "#FFB6C1", // Light pink background
  },
  gif: { 
    width: 250, 
    height: 250, 
    borderRadius: 20, 
    overflow: 'hidden', 
    marginBottom: 20, 
    alignSelf: 'center' 
  },
  title: { 
    fontSize: 24, 
    textAlign: "center", 
    marginBottom: 20, 
    fontWeight: "bold", 
    color: '#9F2B68', // Dark magenta
  },
  emptyText: { 
    fontSize: 16, 
    textAlign: "center", 
    marginTop: 50, 
    color: '#E37383', // Rosy pink for empty text emphasis
  },
  goalItem: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "flex-start", 
    padding: 15, 
    backgroundColor: "#FFF0F3", // Very light pink
    borderRadius: 12, 
    marginBottom: 20, 
    width: "90%", 
    alignSelf: "center" 
  },
  goalText: { 
    fontSize: 18, 
    color: '#9F2B68', // Dark magenta
    fontWeight: 'bold', 
    marginBottom: 5 
  },
  descriptionText: { 
    fontSize: 14, 
    color: '#7A1D4C', // Slightly lighter dark magenta
    marginBottom: 5 
  },
  dateText: { 
    fontSize: 12, 
    color: '#9F2B68', 
    fontStyle: 'italic' 
  },
  buttonsContainer: { 
    flexDirection: "row" 
  },
  updateBtn: { 
    backgroundColor: "#E37383", // Rosy pink button
    paddingVertical: 6, 
    paddingHorizontal: 14, 
    borderRadius: 8, 
    marginRight: 8,
    justifyContent: 'center',
  },
  updateText: { 
    color: "#FFFFFF", 
    fontWeight: "bold" 
  },
  deleteBtn: { 
    backgroundColor: "#9F2B68", // Dark magenta button
    paddingVertical: 6, 
    paddingHorizontal: 14, 
    borderRadius: 8, 
    justifyContent: 'center',
  },
  deleteText: { 
    color: "#FFFFFF", 
    fontWeight: "bold" 
  },
});
