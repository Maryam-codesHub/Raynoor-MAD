import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Dimensions } from 'react-native';

// Import local images
import unst1 from '../assets/unst1.jpg';
import unst2 from '../assets/unst2.jpg';
import unst3 from '../assets/unst3.jpg';

export default function UnstitchedScreen() {
  const screenWidth = Dimensions.get('window').width;

  const unstitchedDresses = [
    {
      id: 1,
      name: 'Winter Linen Suit',
      price: 'Rs. 3,999',
      img: unst1,
    },
    {
      id: 2,
      name: 'Embroidered Khaddar Set',
      price: 'Rs. 4,799',
      img: unst2,
    },
    {
      id: 3,
      name: 'Luxury Velvet Unstitched',
      price: 'Rs. 5,299',
      img: unst3,
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🧵 Winter Unstitched Dresses</Text>
      {unstitchedDresses.map((item) => (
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
