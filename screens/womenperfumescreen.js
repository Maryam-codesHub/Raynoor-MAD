 import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';

export default function WomenPerfumeScreen() {
  const womenPerfumes = [
    { 
      id: 1, 
      name: 'Chanel No.5', 
      price: 'Rs. 14,499', 
      img: 'https://i.pinimg.com/736x/27/69/69/276969b7a92e1a0a9e71a034a23ffb46.jpg',
    },
    { 
      id: 2, 
      name: 'Gucci Bloom', 
      price: 'Rs. 13,499', 
      img: 'https://i.pinimg.com/736x/6d/52/dc/6d52dc1343b5165013a76a4c5c2cbe0f.jpg',
    },
    { 
      id: 3, 
      name: 'Dior J’adore', 
      price: 'Rs. 15,299', 
      img: 'https://i.pinimg.com/736x/d3/3d/b8/d33db83d5e11e8f418cc709e8bb592b8.jpg',
    },
    { 
      id: 4, 
      name: 'YSL Mon Paris', 
      price: 'Rs. 12,999', 
      img: 'https://i.pinimg.com/736x/b1/bc/19/b1bc19b321786a086ce6bfc9808cb1e7.jpg',
    },
    { 
      id: 5, 
      name: 'Burberry Her', 
      price: 'Rs. 11,899', 
      img: 'https://i.pinimg.com/736x/64/5e/f1/645ef1ce259f9efb2f22e0a6137b364f.jpg',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Women's Perfume Collection</Text>
      {womenPerfumes.map((item) => (
        <View key={item.id} style={styles.card}>
          <Image source={{ uri: item.img }} style={styles.image} />
          <Text style={styles.text}>{item.name}</Text>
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
  container: {
    flex: 1,
    backgroundColor: '#F9F6EE', // soft cream background
    padding: 15,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#3E403F', // dark elegant gray text
    textAlign: 'center',
    marginVertical: 15,
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    marginBottom: 10,
  },
  text: {
    fontSize: 18,
    color: '#2F4F4F',
    fontWeight: '600',
    marginBottom: 3,
  },
  price: {
    fontSize: 16,
    color: '#C9A46D', // subtle golden-brown
    marginBottom: 10,
  },
  btn: {
    backgroundColor: '#E6D7B9', // soft golden-beige button
    paddingVertical: 10,
    borderRadius: 10,
  },
  btnText: {
    color: '#3E403F', // dark gray text for contrast
    textAlign: 'center',
    fontWeight: '700',
    fontSize: 16,
  },
});
