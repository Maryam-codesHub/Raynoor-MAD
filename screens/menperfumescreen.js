 import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';

export default function MenPerfumeScreen() {
  const menPerfumes = [
    {
      id: 1,
      name: 'Dior Sauvage',
      price: 'Rs. 12,499',
      img: 'https://images.unsplash.com/photo-1600185365483-26d7e56c8a2b?w=800&auto=format&fit=crop',
    },
    {
      id: 2,
      name: 'Bleu de Chanel',
      price: 'Rs. 13,999',
      img: 'https://images.unsplash.com/photo-1620210154216-c68d6d6aa9b1?w=800&auto=format&fit=crop',
    },
    {
      id: 3,
      name: 'Versace Eros',
      price: 'Rs. 10,999',
      img: 'https://images.unsplash.com/photo-1618354691373-5c13a1b4e6f0?w=800&auto=format&fit=crop',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Men's Perfume Collection 💧</Text>

      {menPerfumes.map((item) => (
        <View key={item.id} style={styles.card}>
          <Image source={{ uri: item.img }} style={styles.image} resizeMode="cover" />
          <View style={styles.details}>
            <Text style={styles.text}>{item.name}</Text>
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
    backgroundColor: '#F5F3EF', // soft beige background
    padding: 15,
  },
  title: {
    fontSize: 26,
    color: '#3A3A3A',
    textAlign: 'center',
    marginVertical: 15,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 12,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
  },
  image: {
    width: '100%',
    height: 240,
    borderRadius: 12,
  },
  details: {
    marginTop: 10,
    alignItems: 'center',
  },
  text: {
    fontSize: 18,
    color: '#2F4F4F',
    fontWeight: '600',
  },
  price: {
    fontSize: 16,
    color: '#A67C52',
    marginBottom: 10,
  },
  btn: {
    backgroundColor: '#E8C9A1', // light sandy gold (matches theme)
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnText: {
    color: '#3A3A3A',
    fontSize: 16,
    fontWeight: '600',
  },
});
