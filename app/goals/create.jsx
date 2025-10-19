import { useState } from 'react';
import { StyleSheet, Text, TextInput, Pressable, Keyboard, Image, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGoals } from '../../hooks/useGoals';
import { useRouter } from 'expo-router';

const Create = () => {
  const [goalText, setGoalText] = useState('');
  const [description, setDescription] = useState('');
  const { createGoal } = useGoals();
  const router = useRouter();

  const handleSubmit = async () => {
    if (!goalText.trim()) return;

    await createGoal({
      goal: goalText,
      description,
      progress: 0
    });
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
          source={require('../../assets/images/mini.gif')}
          style={styles.gif}
          resizeMode="cover" 
        />

        <Text style={styles.title}>Goal Garden</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Name of the task?"
          placeholderTextColor="#9F2B68"
          value={goalText}
          onChangeText={setGoalText}
        />

        <TextInput
          style={styles.bigInput}
          placeholder="List it Here!!"
          placeholderTextColor="#9F2B68"
          value={description}
          onChangeText={setDescription}
          multiline={true}
          textAlignVertical="top"
        />

        <Pressable onPress={handleSubmit} style={styles.button}>
          <Text style={styles.buttonText}>Add</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default Create;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 30, 
    paddingHorizontal: 20,
    backgroundColor: '#FFB6C1', // light pink bg
  },
  gif: {
    width: 250,
    height: 250,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 20,
    alignSelf: 'center',
  },
  title: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
    color: '#9F2B68', // dark magenta
  },
  input: {
    width: 300,
    backgroundColor: '#FFF0F3', // very light pink input bg
    padding: 20,
    borderRadius: 12,
    marginVertical: 10,
    color: '#9F2B68', // dark magenta text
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
    backgroundColor: '#E37383', // rosy pink button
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
    textAlign: 'center',
  },
});
