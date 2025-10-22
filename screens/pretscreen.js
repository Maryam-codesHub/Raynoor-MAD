import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Dimensions } from 'react-native';

// Import local images
import pret1 from '../assets/pret1.jpg';
import pret2 from '../assets/pret2.jpg';
import pret3 from '../assets/pret3.jpg';

export default function PretScreen() {
  const screenWidth = Dimensions.get('window').width;

  const pretDresses = [
    {
      id: 1,
      name: 'Embroidered Linen Shirt',
      price: 'Rs. 4,299',
      img: pret1,
    },
    {
      id: 2,
      name: 'Luxury Wool Kurta',
      price: 'Rs. 5,499',
      img: pret2,
    },
    {
      id: 3,
      name: 'Classic Winter Tunic',
      price: 'Rs. 3,999',
      img: pret3,
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🧣 Winter Pret Dresses</Text>
      {pretDresses.map((item) => (
        <View key={item.id} style={styles.card}>
          <Image source={item.img} style={[styles.image, { width: screenWidth - 40 }]} />
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.price}>{item.price}</Text>
          <TouchableOpacity style={styles.btn}>
            <Text style={styles.btnText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF8F0', padding: 15 },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4C4637',
    textAlign: 'center',
    marginVertical: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    marginBottom: 20,
    elevation: 4,
  },
  image: { height: 260, borderRadius: 16, marginBottom: 10 },
  name: { fontSize: 18, fontWeight: '600', color: '#4A4A4A' },
  price: { fontSize: 16, color: '#A67C52', marginBottom: 8 },
  btn: { backgroundColor: '#E6C9A8', paddingVertical: 10, borderRadius: 10 },
  btnText: { color: '#4C4637', textAlign: 'center', fontWeight: '700' },
});
