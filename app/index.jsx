import { Link } from 'expo-router'
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'

const Home = () => {
  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.titleMain}>S N I P I X</Text>
      </View>

      <Image
        source={require('../assets/images/meme.gif')}
        style={styles.gif}
        resizeMode="cover"
      />

      <Link href="/goals" asChild>
        <TouchableOpacity style={styles.buttonPrimary}>
          <Text style={styles.buttonText}>View Task</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/goals/create" asChild>
        <TouchableOpacity style={styles.buttonSecondary}>
          <Text style={styles.buttonText}>Add a New Task</Text>
        </TouchableOpacity>
      </Link>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFB6C1', // Light pink background
    paddingHorizontal: 20,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  titleMain: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#9F2B68', // Deep magenta title
    letterSpacing: 2,
  },
  gif: {
    width: 250,
    height: 250,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 30,
    alignSelf: 'center',
  },
  buttonPrimary: {
    backgroundColor: '#E37383', // Rosy pink
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 12,
    marginVertical: 10,
    elevation: 5,
    minWidth: 220,
    alignItems: 'center',
  },
  buttonSecondary: {
    backgroundColor: '#9F2B68', // Deep magenta
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 12,
    marginVertical: 10,
    elevation: 5,
    minWidth: 220,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
})

export default Home
