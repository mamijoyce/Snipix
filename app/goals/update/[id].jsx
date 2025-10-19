import { useState, useEffect } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Keyboard, Image, ScrollView, KeyboardAvoidingView, Platform  } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useGoals } from '../../../hooks/useGoals';

const UpdateGoal = () => {
  const { id } = useLocalSearchParams();
  const { goals, updateGoal } = useGoals();
  const router = useRouter();

  const [goalText, setGoalText] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    const goal = goals.find((g) => g.id === id);
    if (goal) {
      setGoalText(goal.goal);
      setDescription(goal.description || '');
    }
  }, [id, goals]);

  const handleUpdate = async () => {
    if (!goalText.trim()) return;

    await updateGoal(id, { goal: goalText, description });
    setGoalText('');
    setDescription('');
    Keyboard.dismiss();
    router.push('/goals');
  };

  return (
    <KeyboardAvoidingView
    style={{ flex: 1 }}
    behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ alignItems: 'center', paddingBottom: 50 }}>
        <Image 
          source={require('../../../assets/images/sailormoon.gif')} 
          style={styles.gif}
          resizeMode="cover"
        />

        <Text style={styles.title}>Update Task</Text>

        <TextInput
          style={styles.input}
          value={goalText}
          onChangeText={setGoalText}
          placeholder="Edit.."
          placeholderTextColor="#9F2B68"
        />

        <TextInput
          style={styles.bigInput}
          value={description}
          onChangeText={setDescription}
          placeholder="Edit.."
          placeholderTextColor="#9F2B68"
          multiline
          textAlignVertical="top"
        />

        <Pressable onPress={handleUpdate} style={styles.button}>
          <Text style={styles.buttonText}>Save Changes</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default UpdateGoal;

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    paddingTop: 30, 
    paddingHorizontal: 20,
    backgroundColor: '#FFB6C1',  // light pink bg to match theme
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
    textAlign: 'center', 
    marginBottom: 20, 
    fontWeight: 'bold', 
    color: '#9F2B68',  // dark magenta for title
  },
  input: { 
    width: 300, 
    backgroundColor: '#FFF0F3',  // very light pink input bg
    padding: 20, 
    borderRadius: 12, 
    marginVertical: 10, 
    color: '#9F2B68',  // dark magenta text
    fontSize: 16,
  },
  bigInput: { 
    width: 300, 
    height: 150, 
    backgroundColor: '#FFF0F3', 
    padding: 20, 
    borderRadius: 12, 
    marginVertical: 10, 
    color: '#9F2B68',
    fontSize: 16,
  },
  button: { 
    padding: 18, 
    backgroundColor: '#E37383',  // rosy pink button
    borderRadius: 12, 
    marginTop: 10,
    shadowColor: '#E37383',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 5,
  },
  buttonText: { 
    color: '#FFFFFF', 
    fontWeight: 'bold', 
    fontSize: 16, 
    textAlign: 'center' 
  },
});
