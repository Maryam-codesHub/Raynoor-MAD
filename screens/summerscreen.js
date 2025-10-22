 import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Dimensions } from 'react-native';

export default function SummerScreen() {
  const screenWidth = Dimensions.get('window').width;

  const summerDresses = [
    {
      id: 1,
      name: 'Floral Lawn Kurta',
      price: 'Rs. 3,499',
      img: require('../assets/floral.jpg'),
    },
    {
      id: 2,
      name: 'Embroidered Cotton Suit',
      price: 'Rs. 4,199',
      img: require('../assets/cotton.jpg'),
    },
    {
      id: 3,
      name: 'Printed Lawn Collection',
      price: 'Rs. 3,299',
      img: require('../assets/printed.jpg'),
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🌸 Summer Collection 🌸</Text>

      {summerDresses.map((item) => (
        <View key={item.id} style={styles.card}>
          <Image
            source={item.img}
            style={[styles.image, { width: screenWidth - 40 }]}
            resizeMode="cover"
          />
          <View style={styles.textContainer}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>{item.price}</Text>
          </View>
          <TouchableOpacity style={styles.btn}>
            <Text style={styles.btnText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

// ---------------- STYLES ----------------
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
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  image: {
    height: 260,
    borderRadius: 16,
    marginBottom: 10,
  },
  textContainer: {
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    color: '#4A4A4A',
    fontWeight: '600',
  },
  price: {
    fontSize: 16,
    color: '#A67C52',
    marginTop: 2,
  },
  btn: {
    backgroundColor: '#E6C9A8',
    paddingVertical: 12,
    borderRadius: 12,
  },
  btnText: {
    color: '#4C4637',
    textAlign: 'center',
    fontWeight: '700',
    fontSize: 16,
  },
});
