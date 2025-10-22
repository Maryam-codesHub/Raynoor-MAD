 import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>RAYNOOR</Text>
      </View>

      {/* Banner Image */}
      <Image
        source={{ uri: 'https://images.pexels.com/photos/994517/pexels-photo-994517.jpeg?auto=compress&cs=tinysrgb&w=800' }}
        style={styles.banner}
        resizeMode="cover"
      />

      {/* Buttons */}
      <TouchableOpacity style={[styles.btn, { backgroundColor: '#BFAF9D' }]} onPress={() => navigation.navigate('WinterScreen')}>
        <Text style={styles.btnText}>Winter Collection ❄️</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, { backgroundColor: '#D9CFC4' }]} onPress={() => navigation.navigate('SummerScreen')}>
        <Text style={styles.btnText}>Summer Collection ☀️</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, { backgroundColor: '#C5D6C4' }]} onPress={() => navigation.navigate('PerfumeScreen')}>
        <Text style={styles.btnText}>Perfumes 🌸</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, { backgroundColor: '#A89F91' }]} onPress={() => navigation.navigate('SaleScreen')}>
        <Text style={styles.btnText}>Sale 🛍️</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E6E6E6', // light grey background
    padding: 20,
  },
  header: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    color: '#3B5323', // subtle bottle green
    letterSpacing: 3,
  },
  banner: {
    width: '100%',
    height: 220,
    borderRadius: 20,
    marginBottom: 25,
  },
  btn: {
    padding: 15,
    marginVertical: 12,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  btnText: {
    color: '#FFF',
    fontSize: 18,
    textAlign: 'center',
    fontWeight: '600',
  },
});
