import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import UnstitchedScreen from './unstitchedscreen';

export default function WinterScreen({ navigation }) {
  const screenWidth = Dimensions.get('window').width;

  const categories = [
    {
      id: 1,
      title: 'Winter Pret Collection',
      img: require('../assets/winter_pret.jpg'),
      screen: 'PretScreen', // Navigates to PretScreen
    },
    {
      id: 2,
      title: 'Winter Unstitched Collection',
      img: require('../assets/winter_unstitched.jpg'),
      screen: 'UnstitchedScreen', // Navigates to UnstitchedScreen
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>❄️ Winter Collection ❄️</Text>
      {categories.map((cat) => (
        <View key={cat.id} style={styles.card}>
          <Image
            source={cat.img}
            style={[styles.image, { width: screenWidth - 40 }]}
            resizeMode="cover"
          />
          <Text style={styles.text}>{cat.title}</Text>
          <TouchableOpacity
            style={styles.btn}
            onPress={() => navigation.navigate('UnstichedScreen')} // ✅ Fixed navigation
          >
            <Text style={styles.btnText}>Explore</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
    padding: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4C4637',
    textAlign: 'center',
    marginVertical: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 12,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },
  image: {
    height: 250,
    borderRadius: 16,
    marginBottom: 12,
  },
  text: {
    fontSize: 20,
    fontWeight: '600',
    color: '#4C4637',
    textAlign: 'center',
    marginBottom: 10,
  },
  btn: {
    backgroundColor: '#C4A484',
    paddingVertical: 12,
    borderRadius: 12,
  },
  btnText: {
    color: '#FFF',
    textAlign: 'center',
    fontWeight: '700',
    fontSize: 16,
  },
});
